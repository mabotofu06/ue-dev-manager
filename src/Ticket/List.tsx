import React, { useEffect, useState } from "react";
import type { TicketData } from "../_interfaces/data";
import type { PropsValue } from "../_interfaces/type";
import CONST, { PRIORITIES, STATUSES } from "../_constants/def";
import { AttachBtn } from "../Common/Button";
import "../_style/table.css";
import { getTicketList } from "../_api/bff";
import { useLoadingModalStore } from "../_store/loadingModalStore";

// タスクリスト
function TicketTable({ tickets }: { tickets: Array<TicketData> }) {
  const GoToDetail = (id: string) => {
    window.location.href = `${CONST.FRONT.PAGES.TICKET.path}?id=${id}`;
  }
  return (
    <table className="ticket-table">
      <thead className="bg-slate-800">
        <tr>
          <th className="no text-left px-4 py-2">No</th>
          <th className="title text-left px-4 py-2">Title</th>
          <th className="status text-left px-4 py-2">Status</th>
          <th className="progress text-left px-4 py-2">Progress</th>
          <th className="priority text-left px-4 py-2">Priority</th>
          <th className="due-to text-left px-4 py-2">DueTo</th>
          <th className="updated text-left px-4 py-2">Updated</th>
          <th className="created text-left px-4 py-2">Created</th>
        </tr>
      </thead>
      <tbody>
        {tickets.map(ticket => (
          <tr key={ticket.id}
              className={`border-t border-slate-700${ticket.statusCode === CONST.STATUS.DONE.code ? ' text-slate-600' : ''}`}
              onClick={() => GoToDetail(ticket.id)}
          >
            <td className="no px-4 py-2">{tickets.indexOf(ticket) + 1}</td>
            <td className="title px-4 py-2">{ticket.title}</td>
            <td className="status px-4 py-2">{
              Object.values(CONST.STATUS)
                .find(status => status.code === ticket.statusCode)?.label ?? CONST.STATUS.TODO.label}
            </td>
            <td className="progress px-4 py-2">
              {ticket.statusCode === CONST.STATUS.IN_PROGRESS.code
                ? (ticket.progress ?? 0) + "%"
                : ticket.statusCode === CONST.STATUS.DONE.code
                  ? "100%" : "-"
              }
            </td>
            <td className="priority px-4 py-2">{PRIORITIES.find(p => p.code === ticket.priority)?.label ?? '-'}</td>
            <td className="due-to px-4 py-2">{ticket.dueDate ? new Date(ticket.dueDate).toLocaleString().replace(/(\d{4}\/\d{1,2}\/\d{1,2}).+/g, '$1') : '-'}</td>
            <td className="updated px-4 py-2">{ticket.updated ? new Date(ticket.updated).toLocaleString() : '-'}</td>
            <td className="created px-4 py-2">{ticket.created ? new Date(ticket.created).toLocaleString() : '-'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function TicketsFilter({statusList, dueDateFrom, dueDateTo}: {
  statusList: PropsValue<string[]>;
  dueDateFrom: PropsValue<Date | null>;
  dueDateTo: PropsValue<Date | null>;
}) {
  const [_statusList, setStatusList] = statusList;
  const [_dueDateFrom, setDueDateFrom] = dueDateFrom;
  const [_dueDateTo, setDueDateTo] = dueDateTo;
  return (
    <div className="tickets-filter">
      <div className="flex text-2xl mb-4">
        {STATUSES.map(status => (
          <div key={status.code} className="flex items-center mr-4">
            <input
              className="w-4 h-4"
              type="checkbox"
              key={status.code}
              value={status.code}
              checked={_statusList.includes(status.code)}
              onChange={(e) => {
                if (e.target.checked) {
                  setStatusList([..._statusList, status.code]);
                } else {
                  setStatusList(_statusList.filter(code => code !== status.code));
                }
              }}
            />
            <span className="ms-1">{status.label}</span>
          </div>
        ))}
      </div>
      <div className="flex text-xl mb-4 items-center">
        <input type="date"
          className="text-xl bg-slate-800 text-slate-100 p-2 mb-4 rounded"
          value={_dueDateFrom ? _dueDateFrom.toISOString().split('T')[0] : ''}
          onChange={(e) => setDueDateFrom(e.target.value ? new Date(e.target.value) : null)}
          placeholder="期限日(From)"
        />
        ～
        <input type="date"
          className="text-xl bg-slate-800 text-slate-100 p-2 mb-4 rounded"
          value={_dueDateTo ? _dueDateTo.toISOString().split('T')[0] : ''}
          onChange={(e) => setDueDateTo(e.target.value ? new Date(e.target.value) : null)}
          placeholder="期限日(To)"
        />
      </div>
    </div>
  )

}

function Page() {
  const [statusList, setStatusList] = useState<string[]>(STATUSES.map(status => status.code));
  const [dueDateFrom, setDueDateFrom] = useState<Date | null>(null);
  const [dueDateTo, setDueDateTo] = useState<Date | null>(null);
  const [getTicket, setGetTicket] = useState<boolean>(false);
  const [tickets, setTickets] = useState<Array<TicketData>>([]);
  const [allTickets, setAllTickets] = useState<Array<TicketData>>([]);

  const setLoading = useLoadingModalStore((state) => state.setLoading);

  useEffect(() => {
    setLoading(true);
    getTicketList().then(tickets => {
      setAllTickets(tickets);
      setTickets(tickets);
      setGetTicket(true);
    })
    .catch((error) => {
      console.error('Error fetching tasks and tickets:', error);
    })
    .finally(() => {
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    let filteredTickets = allTickets;
    if (statusList.length > 0) {
      filteredTickets = filteredTickets.filter(ticket => statusList.includes(ticket.statusCode));
    }
    if (dueDateFrom) {
      filteredTickets = filteredTickets.filter(ticket => ticket.dueDate && ticket.dueDate >= dueDateFrom);
    }
    if (dueDateTo) {
      filteredTickets = filteredTickets.filter(ticket => ticket.dueDate && ticket.dueDate <= dueDateTo);
    }
    setTickets(filteredTickets);
  }, [statusList, dueDateFrom, dueDateTo, allTickets]);

  return (
    <div className="min-w-screen min-h-screen bg-slate-900 text-slate-100">
      <TicketsFilter
        statusList={[statusList, setStatusList]}
        dueDateFrom={[dueDateFrom, setDueDateFrom]}
        dueDateTo={[dueDateTo, setDueDateTo]}
      />
      <TicketTable tickets={getTicket ? tickets : []} />
      <div className="fixed bottom-5 right-5 mb-4">
        <AttachBtn
          label="新規チケット"
          onClick={() => window.location.href = CONST.FRONT.PAGES.TICKET_CREATE.path}
        />
      </div>
    </div>
  );
}

export default Page;