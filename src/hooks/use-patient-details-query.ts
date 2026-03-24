import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/query-keys";
import { patientsService } from "@/services/patients-service";

export function usePatientDetailsQuery(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.patientDetails(id),
    queryFn: () => patientsService.getPatientById(id),
    enabled: !!id,
  });
}
