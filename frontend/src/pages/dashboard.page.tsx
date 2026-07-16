import React, { FC, useState, useEffect, useCallback, useContext } from "react";

import { RouteComponentProps } from "@reach/router";
import { IUserProps } from "../dtos/user.dto";
import { UserCard } from "../components/users/user-card";
import { CircularProgress } from "@mui/material";

import { BackendClient } from "../clients/backend.client";

const backendClient = new BackendClient();

export const DashboardPage: FC<RouteComponentProps> = () => {
  const [users, setUsers] = useState<IUserProps[]>([]);
  const [loading, setLoading] = useState<Boolean>(true);
  const [search, setSearch] = useState<string>("");
  const [page, setPage] = useState(0);

  const fetchData = useCallback(async(nextPage?: number) => {
    setLoading(true);
    const result = await backendClient.getAllUsers(search, nextPage || page);
    setUsers(result.data);
    setLoading(false);
  }, [search, page])

  const handleSearch = useCallback(() => {
    fetchData()
  }, [search]);

  const handlePrevious = useCallback(() => {
    const nextPage = page - 1;
    setPage(prev => prev-1)
    fetchData(nextPage)
  }, [page])

  const handleNext = useCallback(() => {
    const nextPage = page + 1;
    setPage(prev => prev+1)
    fetchData(nextPage)
  }, [page])

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={{ paddingTop: "30px" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <input value={search} onChange={(e) => setSearch(e.target.value)} type="text" />
          <button onClick={handleSearch}>Search</button>
        </div>
        {loading ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100vh",
            }}
          >
            <CircularProgress size="60px" />
          </div>
        ) : (
          <div>
            {users.length
              ? users.map((user) => {
                  return <UserCard key={user.id} {...user} />;
                })
              : null}
          </div>
        )}
        <div>
          <button onClick={handlePrevious}>PREV</button>
          <button onClick={handleNext}>NEXT</button>
        </div>
      </div>
    </div>
  );
};
