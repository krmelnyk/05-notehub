import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useDebouncedCallback } from 'use-debounce';
import { fetchNotes } from '../../services/noteService';
import SearchBox from '../SearchBox/SearchBox';
import Pagination from '../Pagination/Pagination';
import NoteList from '../NoteList/NoteList';
import Modal from '../Modal/Modal';
import NoteForm from '../NoteForm/NoteForm';
import css from './App.module.css';

export default function App() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const handleSearch = useDebouncedCallback((value: string) => {
    setSearch(value.trim());
    setPage(1);
  }, 400);
  const { data, isFetching, isError, refetch } = useQuery({
    queryKey: ['notes', page, search],
    queryFn: () => fetchNotes({ page, search }),
  });
  function closeModal() {
    setIsOpen(false);
  }
  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox onSearch={handleSearch} />
        {data && data.totalPages > 1 && (
          <Pagination
            page={page}
            totalPages={data.totalPages}
            onChange={setPage}
          />
        )}
        <button
          type="button"
          className={css.button}
          onClick={() => setIsOpen(true)}
        >
          Create note +
        </button>
      </header>
      {isFetching && <p role="status">Loading notes…</p>}
      {isError && (
        <p role="alert">
          Could not load notes.{' '}
          <button type="button" onClick={() => refetch()}>
            Try again
          </button>
        </p>
      )}
      {data && data.notes.length > 0 && (
        <NoteList
          notes={data.notes}
          onLastDelete={() => setPage(Math.max(1, page - 1))}
        />
      )}
      {data && !data.notes.length && !isFetching && (
        <p role="status">
          {search ? 'No matching notes.' : 'No notes yet.'}{' '}
          {page > 1 && <button onClick={() => setPage(1)}>First page</button>}
        </p>
      )}
      {isOpen && (
        <Modal onClose={closeModal}>
          <NoteForm
            onClose={closeModal}
            onCreated={() => {
              setPage(1);
              closeModal();
            }}
          />
        </Modal>
      )}
    </div>
  );
}
