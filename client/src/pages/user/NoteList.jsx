import React, { useState, useEffect } from 'react'
import SearchBar from '../../components/user/SearchBar'
import { useNavigate, useSearchParams } from 'react-router-dom'
import NoteCard from '../../components/user/NoteCard'
import { assets } from '../../assets/assets'
import { api } from '../../api/axios'

const contentTabs = [
  { label: 'All', value: '' },
  { label: 'Academic', value: 'ACADEMIC' },
  { label: 'Skills', value: 'SKILL' },
  { label: 'Creative', value: 'CREATIVE' },
]

const skillOptions = [
  'PROGRAMMING',
  'DESIGN',
  'BUSINESS',
  'LIFE_SKILLS',
  'LANGUAGE',
  'PERSONALITY_DEVELOPMENT',
  'MUSIC',
  'PHOTOGRAPHY',
  'OTHERS',
]

const creativeOptions = ['POEM', 'PROSE', 'EBOOK', 'OTHERS']

const academicLevels = [
  { label: 'University', value: 'UNIVERSITY' },
  { label: 'School', value: 'SCHOOL' },
]

const semesterOptions = Array.from({ length: 8 }, (_, index) => index + 1)
const classOptions = Array.from({ length: 12 }, (_, index) => index + 1)

const NoteList = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || '';
  const contentType = searchParams.get('contentType') || '';
  const educationLevel = searchParams.get('educationLevel') || '';
  const university = searchParams.get('university') || '';
  const degree = searchParams.get('degree') || '';
  const semester = searchParams.get('semester') || '';
  const board = searchParams.get('board') || '';
  const schoolClass = searchParams.get('schoolClass') || '';
  const creativeType = searchParams.get('creativeType') || '';
  const skill = searchParams.get('skill') || '';
  const page = Number(searchParams.get('page')) || 1;
  const limit = Number(searchParams.get('limit')) || 12;

  const [allNotes, setAllNotes] = useState([]);
  const [totalPages, setTotalPages] = useState(1);

  const buildListParams = () => {
    const params = {
      page,
      limit,
    };
    const keys = [
      'search',
      'sort',
      'contentType',
      'educationLevel',
      'university',
      'degree',
      'semester',
      'board',
      'schoolClass',
      'skill',
      'creativeType',
      'page',
      'limit',
    ];

    keys.forEach((key) => {
      const value = searchParams.get(key);
      if (value && value.trim() !== '') {
        params[key] = value;
      }
    });

    return params;
  };

  useEffect(() => {
    const fetchAllNotes = async () => {
      try {
        const response = await api.get('/notes', {
          params: buildListParams(),
        });
        setAllNotes(response.data.notes || []);
        setTotalPages(response.data.pagination.totalPages);
      } catch (err) {
        console.error(err);
      }
    };

    fetchAllNotes();
  }, [searchParams]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);

    if (value && value.trim() !== '') {
      next.set(key, value);
    } else {
      next.delete(key);
    }

    next.set('page', 1);

    setSearchParams(next);
  };

  const handleCategoryChange = (value) => {
    const next = new URLSearchParams(searchParams);

    if (value) {
      next.set('contentType', value);
    } else {
      next.delete('contentType');
    }

    if (value !== 'ACADEMIC') {
      next.delete('educationLevel');
      next.delete('university');
      next.delete('degree');
      next.delete('semester');
      next.delete('board');
      next.delete('schoolClass');
    }

    if (value !== 'CREATIVE') {
      next.delete('creativeType');
    }

    if (value !== 'SKILL') {
      next.delete('skill');
    }

    next.set('page', '1');

    setSearchParams(next);
  };

  const handleEducationLevelChange = (value) => {
    const next = new URLSearchParams(searchParams);

    if (value) {
      next.set('educationLevel', value);
    } else {
      next.delete('educationLevel');
    }

    next.delete('university');
    next.delete('degree');
    next.delete('semester');
    next.delete('board');
    next.delete('schoolClass');

    if (value === 'UNIVERSITY') {
      next.delete('board');
      next.delete('schoolClass');
    }

    if (value === 'SCHOOL') {
      next.delete('university');
      next.delete('degree');
      next.delete('semester');
    }

    next.set('page', '1');

    setSearchParams(next);
  };

  const handlePageChange = (newPage) => {
    const next = new URLSearchParams(searchParams);

    next.set('page', newPage.toString());

    setSearchParams(next);
  };

  const clearSearch = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('search');

    next.set('page', '1');
    setSearchParams(next);
  };

  return (
    <>
      <div className='relative md:px-36 px-8 pt-20 text-left'>
        <div className='flex md:flex-row flex-col items-start gap-6 w-full justify-between'>
          <h1 className='text-4xl font-semibold text-gray-800'>Notes</h1>
          <div className='flex md:flex-row flex-col gap-2 justify-end w-full'>
            <SearchBar
              data={search}
              sort={sort}
              showFilter={true}
              searchParams={searchParams}
              setSearchParams={setSearchParams}
            />
          </div>
        </div>

        <div className='mt-8 flex flex-wrap gap-2'>
          {contentTabs.map((tab) => {
            const isActive = contentType === tab.value || (!contentType && !tab.value);

            return (
              <button
                key={tab.label}
                type='button'
                onClick={() => handleCategoryChange(tab.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${isActive
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-gray-500'
                  }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {contentType === 'ACADEMIC' && (
          <div className='mt-6 grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <label className='block text-sm font-semibold text-gray-700 mb-2'>Education Level</label>
              <select
                value={educationLevel}
                onChange={(e) => handleEducationLevelChange(e.target.value)}
                className='w-full h-12 px-4 bg-white border border-gray-500/20 rounded outline-none text-gray-700 text-sm cursor-pointer'
              >
                <option value=''>Select Education Level</option>
                {academicLevels.map((level) => (
                  <option key={level.value} value={level.value}>
                    {level.label}
                  </option>
                ))}
              </select>
            </div>

            {educationLevel === 'UNIVERSITY' && (
              <>
                <div>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>University</label>
                  <input
                    type='text'
                    value={university}
                    onChange={(e) => updateParam('university', e.target.value)}
                    placeholder='Enter university'
                    className='w-full h-12 px-4 bg-white border border-gray-500/20 rounded outline-none text-gray-700 text-sm'
                  />
                </div>

                <div>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>Degree</label>
                  <input
                    type='text'
                    value={degree}
                    onChange={(e) => updateParam('degree', e.target.value)}
                    placeholder='Enter degree'
                    className='w-full h-12 px-4 bg-white border border-gray-500/20 rounded outline-none text-gray-700 text-sm'
                  />
                </div>

                <div>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>Semester</label>
                  <select
                    value={semester}
                    onChange={(e) => updateParam('semester', e.target.value)}
                    className='w-full h-12 px-4 bg-white border border-gray-500/20 rounded outline-none text-gray-700 text-sm cursor-pointer'
                  >
                    <option value=''>Select Semester</option>
                    {semesterOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {educationLevel === 'SCHOOL' && (
              <>
                <div>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>Board</label>
                  <input
                    type='text'
                    value={board}
                    onChange={(e) => updateParam('board', e.target.value)}
                    placeholder='Enter board'
                    className='w-full h-12 px-4 bg-white border border-gray-500/20 rounded outline-none text-gray-700 text-sm'
                  />
                </div>

                <div>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>Class</label>
                  <select
                    value={schoolClass}
                    onChange={(e) => updateParam('schoolClass', e.target.value)}
                    className='w-full h-12 px-4 bg-white border border-gray-500/20 rounded outline-none text-gray-700 text-sm cursor-pointer'
                  >
                    <option value=''>Select Class</option>
                    {classOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}
          </div>
        )}

        {contentType === 'SKILL' && (
          <div className='mt-6 max-w-xl'>
            <label className='block text-sm font-semibold text-gray-700 mb-2'>Skill</label>
            <select
              value={skill}
              onChange={(e) => updateParam('skill', e.target.value)}
              className='w-full h-12 px-4 bg-white border border-gray-500/20 rounded outline-none text-gray-700 text-sm cursor-pointer'
            >
              <option value=''>Select Skill</option>
              {skillOptions.map((option) => (
                <option key={option} value={option}>
                  {option.replace(/_/g, ' ')}
                </option>
              ))}
            </select>
          </div>
        )}

        {contentType === 'CREATIVE' && (
          <div className='mt-6 max-w-xl'>
            <label className='block text-sm font-semibold text-gray-700 mb-2'>Creative Type</label>
            <select
              value={creativeType}
              onChange={(e) => updateParam('creativeType', e.target.value)}
              className='w-full h-12 px-4 bg-white border border-gray-500/20 rounded outline-none text-gray-700 text-sm cursor-pointer'
            >
              <option value=''>Select Creative Type</option>
              {creativeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        )}

        {search && (
          <div className='inline-flex items-center gap-4 px-4 py-2 border mt-8 mb-8 text-gray-600'>
            <p>{search}</p>
            <img src={assets.cross_icon} alt='' className='cursor-pointer' onClick={clearSearch} />
          </div>
        )}

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 my-16 gap-3 px-2 md:p-0'>
          {allNotes.map((note, index) => (
            <NoteCard key={index} note={note} />
          ))}
        </div>

        {totalPages >= 1 && (
          <div className="flex justify-center items-center gap-2 mt-10 mb-10">

            {Array.from({ length: totalPages }, (_, index) => {
              const pageNumber = index + 1;

              return (
                <button
                  key={pageNumber}
                  onClick={() => handlePageChange(pageNumber)}
                  className={`px-4 py-2 rounded border ${pageNumber === Number(page)
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-gray-500'
                    }`}
                >
                  {pageNumber}
                </button>
              );
            })}

          </div>
        )}

      </div>
    </>
  )
}

export default NoteList