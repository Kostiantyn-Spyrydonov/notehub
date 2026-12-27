"use client";

import css from "./Notes.module.css";
import { fetchNotes } from "@/lib/api";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import NoteList from "@/components/NoteList/NoteList";
import SearchBox from "@/components/SearchBox/SearchBox";
import Modal from "@/components/Modal/Modal";
import NoteForm from "@/components/NoteForm/NoteForm";
import Pagination from "@/components/Pagination/Pagination";

export default function NotesClient() {
  const [search, setSearch] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["notes", search, page],
    queryFn: () => fetchNotes({ search, page }),
    placeholderData: keepPreviousData,
    staleTime: 30 * 1000,
  });

  const totalPages = data?.totalPages ?? 0;

  const handleSearch = useDebouncedCallback((newValue: string) => {
    setSearch(newValue);
    setPage(1);
  }, 500);

  return (
    <main className={css.app}>
      <div className={css.toolbar}>
        <SearchBox onChangeText={handleSearch} />
        {totalPages > 1 && (
          <Pagination
            totalPages={totalPages}
            currentPage={page}
            onPageChange={setPage}
          />
        )}
        <button className={css.button} type="button" onClick={openModal}>
          Create note +
        </button>
      </div>
      {isLoading && <p>Loading...</p>}
      {data && data.notes.length > 0 && <NoteList notes={data.notes} />}
      {isError && <p>Something went wrong</p>}

      {isModalOpen && (
        <Modal onClose={closeModal} label="Create note">
          <NoteForm onClose={closeModal} />
        </Modal>
      )}
    </main>
  );
}
