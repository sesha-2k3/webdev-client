"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import * as client from "../../../client";
import PeopleTable from "../Table";
import { emptyUser, type User } from "../../../../account/AccountContext";

export default function PeopleTablePage() {
  const params = useParams<{ cid: string }>();
  const cid = params.cid ?? "RS101";
  const [users, setUsers] = useState<any[]>([]);
  const [person, setPerson] = useState<User>(emptyUser);

  const fetchUsers = async () => {
    const enrolled = await client.findUsersForCourse(cid);
    setUsers(enrolled);
  };

  useEffect(() => {
    void fetchUsers();
  }, [cid]);

  const addPerson = () => {
    setUsers([...users, { ...person, _id: crypto.randomUUID() }]);
    setPerson(emptyUser);
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <input
          id="wd-people-first-name"
          placeholder="First name"
          className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
          value={person.firstName}
          onChange={(e) => setPerson({ ...person, firstName: e.target.value })}
        />
        <input
          id="wd-people-last-name"
          placeholder="Last name"
          className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
          value={person.lastName}
          onChange={(e) => setPerson({ ...person, lastName: e.target.value })}
        />
        <select
          id="wd-people-role"
          className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
          value={person.role}
          onChange={(e) => setPerson({ ...person, role: e.target.value })}
        >
          <option value="STUDENT">Student</option>
          <option value="TA">Teaching assistant</option>
          <option value="FACULTY">Faculty</option>
        </select>
        <button
          type="button"
          id="wd-people-add-click"
          className="rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
          onClick={addPerson}
        >
          Add Person
        </button>
      </div>
      <PeopleTable users={users} fetchUsers={() => void fetchUsers()} />
    </div>
  );
}
