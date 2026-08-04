import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../../api/axios";
import toast from "react-hot-toast";
import { Sparkles } from "lucide-react";

import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc =
    `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const PdfViewer = () => {

    const answerRef = useRef(null);

    const { noteId } = useParams();

    const [pdfUrl, setPdfUrl] = useState("");
    const [loading, setLoading] = useState(true);

    const [numPages, setNumPages] = useState(0);
    const [pageNumber, setPageNumber] = useState(1);
    const [scale, setScale] = useState(1);

    const [pageInput, setPageInput] = useState("1");
    const [pageWidth, setPageWidth] = useState(850);

    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");
    const [askingAi, setAskingAi] = useState(false);

    const onDocumentLoadSuccess = ({ numPages }) => {
        setNumPages(numPages);
    };

    useEffect(() => {
        setPageInput(pageNumber.toString());
    }, [pageNumber]);

    useEffect(() => {

        const fetchPdf = async () => {

            try {

                const response = await api.get(`/notes/view/${noteId}`);

                setPdfUrl(response.data.signedUrl);

            }
            catch (err) {

                toast.error(
                    err.response?.data?.message ||
                    "Unable to load PDF"
                );

            }
            finally {

                setLoading(false);

            }

        };

        fetchPdf();

    }, [noteId]);

    useEffect(() => {

        const updateWidth = () => {

            if (window.innerWidth < 640) {

                setPageWidth(window.innerWidth - 30);

            }

            else if (window.innerWidth < 1024) {

                setPageWidth(window.innerWidth - 80);

            }

            else {

                setPageWidth(850);

            }

        };

        updateWidth();

        window.addEventListener("resize", updateWidth);

        return () => window.removeEventListener("resize", updateWidth);

    }, []);

    useEffect(() => {
        if (answer) {
            answerRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    }, [answer]);

    const getCurrentPageImage = () => {

        const canvas = document.querySelector(".react-pdf__Page canvas");

        if (!canvas) return null;

        return new Promise((resolve) => {

            canvas.toBlob((blob) => {

                resolve(blob);

            },
                "image/jpeg",
                0.6
            );

        });

    };

    const handleAskAI = async () => {
        if (!question.trim()) {
            toast.error("Please enter a question.");
            return;
        }

        setAskingAi(true);
        setAnswer(""); // Clear previous answer

        try {
            const imageBlob = await getCurrentPageImage();

            if (!imageBlob) {
                toast.error("Could not capture page image.");
                return;
            }

            // Sending request using FormData 
            const formData = new FormData();
            formData.append("image", imageBlob, `page_${pageNumber}.png`);
            formData.append("question", question);
            formData.append("pageNumber", pageNumber.toString());

            const response = await api.post(`/notes/${noteId}/ask-ai`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            setAnswer(response.data.answer);

        } catch (err) {
            if (err.response?.status === 429) {
                toast.error(
                    "Rate limit reached! You can ask more questions after 1 hour or at midnight Pacific Time.",
                    {
                        duration: 6000,
                    }
                );
            } else {
                toast.error(err.response?.data?.message || "Failed to get AI response.");
            }
        } finally {
            setAskingAi(false);
        }
    };

    const handlePageJump = () => {

        const page = Number(pageInput);

        if (
            Number.isNaN(page) ||
            page < 1 ||
            page > numPages
        ) {
            toast.error("Invalid page number");
            setPageInput(pageNumber.toString());
            return;
        }

        setPageNumber(page);

    };

    return (

        <div className="min-h-screen bg-slate-100 py-4 sm:py-8">

            {

                loading ?

                    <div className="flex justify-center py-20">
                        Loading PDF...
                    </div>

                    :

                    <div className="mx-auto flex max-w-7xl flex-col items-center px-2 sm:px-4">

                        {/* Toolbar */}

                        <div className="sticky top-2 sm:top-4 z-10 mb-6 flex flex-wrap items-center justify-center gap-2 sm:gap-4 rounded-2xl border border-slate-200 bg-white/90 px-3 sm:px-6 py-2 backdrop-blur-md shadow-lg">

                            {/* Previous */}

                            <button
                                onClick={() => setPageNumber(prev => prev - 1)}
                                disabled={pageNumber <= 1}
                                className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <span className="hidden sm:inline">
                                    Previous
                                </span>

                                <span className="sm:hidden">
                                    ←
                                </span>
                            </button>

                            <div className="flex items-center gap-2">

                                <input
                                    type="number"
                                    min={1}
                                    max={numPages}
                                    value={pageInput}
                                    onChange={(e) => setPageInput(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                            handlePageJump();
                                        }
                                    }}
                                    onBlur={handlePageJump}
                                    className="w-16 outline-none appearance-none rounded-lg border border-slate-300 px-2 py-1 text-center text-sm focus:border-black"
                                />

                                <span className="text-sm font-semibold text-slate-700">
                                    / {numPages}
                                </span>

                            </div>

                            {/* Next */}

                            <button
                                onClick={() => setPageNumber(prev => prev + 1)}
                                disabled={pageNumber >= numPages}
                                className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <span className="hidden sm:inline">
                                    Next
                                </span>

                                <span className="sm:hidden">
                                    →
                                </span>
                            </button>

                            <div className="hidden h-5 w-px bg-slate-300 sm:block"></div>

                            {/* Zoom Out */}

                            <button
                                onClick={() => setScale(prev => Math.max(0.6, prev - 0.1))}
                                className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 font-bold hover:bg-slate-200"
                            >
                                -
                            </button>

                            <span className="min-w-13.75 text-center text-xs sm:text-sm font-semibold">

                                {(scale * 100).toFixed(0)}%

                            </span>

                            {/* Zoom In */}

                            <button
                                onClick={() => setScale(prev => Math.min(3, prev + 0.1))}
                                className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 font-bold hover:bg-slate-200"
                            >
                                +
                            </button>

                        </div>

                        {/* PDF */}

                        <div className="w-full overflow-auto rounded-2xl border border-slate-200 bg-white p-2 sm:p-4 shadow-xl flex justify-center">

                            <Document
                                file={pdfUrl}
                                onLoadSuccess={onDocumentLoadSuccess}
                            >

                                <Page
                                    pageNumber={pageNumber}
                                    width={pageWidth * scale}
                                    renderAnnotationLayer
                                    renderTextLayer
                                />

                            </Document>

                        </div>



                        <div className="mt-8 w-full max-w-5xl rounded-2xl border border-slate-200 bg-white p-6 shadow">


                            <div className="flex flex-row gap-2">
                                <Sparkles size={30} className="text-black"></Sparkles>

                                <h2 className="text-sm sm:text-2xl font-bold">
                                    Ask AI about this page
                                </h2>
                            </div>




                            <textarea
                                rows={3}
                                value={question}
                                onChange={(e) => setQuestion(e.target.value)}
                                placeholder="Ask anything about the current page..."
                                className="mt-4 w-full rounded-xl border border-slate-300 p-4 outline-none resize-none"
                            />

                            {
                                askingAi ?
                                    <button
                                        disabled
                                        className="mt-4 rounded-xl bg-black px-6 py-3 text-white disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        Generating Answer...
                                    </button>
                                    :
                                    <button
                                        onClick={handleAskAI}
                                        className="mt-4 rounded-xl bg-black px-6 py-3 text-white"
                                    >
                                        Ask AI
                                    </button>
                            }

                        </div>

                        {
                            answer && (

                                <div ref={answerRef} className="mt-6 w-full max-w-5xl rounded-2xl border border-slate-200 bg-white p-6 shadow">

                                    <h3 className="text-xl font-bold">
                                        AI Answer
                                    </h3>

                                    <p className="mt-4 whitespace-pre-wrap leading-8">
                                        {answer}
                                    </p>

                                </div>

                            )
                        }


                    </div>



            }

        </div>

    );

};

export default PdfViewer;