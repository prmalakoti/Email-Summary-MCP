import { useEffect, useState } from "react";
import api from "../api/gmailApi";
import type { DashboardResponse } from "../types/email";

export default function useDashboard() {
    const [data, setData] = useState<DashboardResponse>();

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api
            .get("/gmail/dashboard")
            .then((res) => setData(res.data))
            .finally(() => setLoading(false));
    }, []);

    return {
        data,
        loading,
    };
}