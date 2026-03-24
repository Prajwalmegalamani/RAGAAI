import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/query-keys";
import { patientsService } from "@/services/patients-service";

export function usePatientsQuery() {
  return useQuery({
    queryKey: QUERY_KEYS.patients,
    queryFn: patientsService.getPatients,
  });
}
