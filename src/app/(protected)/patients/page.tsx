"use client";

import { useEffect, useMemo, useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { LoadingCards, LoadingTable } from "@/components/shared/loading-state";
import { ErrorState } from "@/components/shared/error-state";
import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { PatientFilters } from "@/components/patients/patient-filters";
import { PatientViewToggle } from "@/components/patients/patient-view-toggle";
import { PatientGrid } from "@/components/patients/patient-grid";
import { PatientListView } from "@/components/patients/patient-list";
import { usePatientsQuery } from "@/hooks/use-patients-query";
import { usePatientPreferencesStore } from "@/store/use-patient-preferences-store";

const PAGE_SIZE = 12;

export default function PatientsPage() {
  const { data: patients, isLoading, error, refetch } = usePatientsQuery();
  const { view, search, statusFilter } = usePatientPreferencesStore();
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (!patients) return [];
    return patients.filter((p) => {
      const matchesSearch =
        !search ||
        `${p.firstName} ${p.lastName}`
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        p.condition.toLowerCase().includes(search.toLowerCase()) ||
        p.id.toLowerCase().includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || p.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [patients, search, statusFilter]);

  // Reset to page 1 when filters change
  useEffect(() => setPage(1), [search, statusFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const safePage = Math.min(page, totalPages || 1);

  const paginated = useMemo(
    () => filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filtered, safePage]
  );

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Patients"
        description={`${filtered.length} of ${patients?.length ?? 0} patients`}
        actions={<PatientViewToggle />}
      />

      <PatientFilters />

      {isLoading &&
        (view === "grid" ? (
          <LoadingCards count={PAGE_SIZE} />
        ) : (
          <LoadingTable rows={PAGE_SIZE} />
        ))}

      {error && (
        <ErrorState
          message="Could not load patients."
          onRetry={() => refetch()}
        />
      )}

      {!isLoading && !error && filtered.length === 0 && (
        <EmptyState
          title="No patients found"
          message="Try adjusting your search or filters."
        />
      )}

      {!isLoading && !error && paginated.length > 0 && (
        <>
          {view === "grid" ? (
            <PatientGrid patients={paginated} />
          ) : (
            <PatientListView patients={paginated} />
          )}

          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            totalItems={filtered.length}
            pageSize={PAGE_SIZE}
          />
        </>
      )}
    </div>
  );
}
