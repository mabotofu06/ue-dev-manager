import { useEffect, useState } from "react";
import type { TicketData, TicketAbsData } from "../_interfaces/data";
import { PropsValue } from "../_interfaces/type";
import { CustomButton } from "../Common/CustomButton";
import { useTicketListModalStore } from "../_store/ticketListModalStore";
import { getTicketList } from "../_api/bff";

function TicketList({ ticketList, tickets }: { ticketList: TicketData[], tickets: PropsValue<TicketAbsData[]> }) {
  const [selectedTickets, setSelectedTickets] = tickets;
  const queryParams = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
  const id = queryParams.get('id');

  const handleCheckboxChange = (ticketId: string) => {
    setSelectedTickets((prevSelected) => {
      if (prevSelected.some(ticket => ticket.id === ticketId)) {
        return prevSelected
          .filter((ticket) => ticket.id !== ticketId)
          .map(ticket => ({ id: ticket.id, title: ticket.title }));
      } else {
        const foundTicket = ticketList
          .map(ticket => ({ id: ticket.id, title: ticket.title }))
          .find(ticket => ticket.id === ticketId);
        if (foundTicket) {
          return [...prevSelected, foundTicket];
        }
        return prevSelected;
      }
    });
  };

  return (
    <div className="overflow-y-auto max-h-[800px] mx-5">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-700">
            <th className="p-2"></th>
            <th className="p-2">タイトル</th>
          </tr>
        </thead>
        <tbody className="bg-slate-800">
          {ticketList.filter(ticket => ticket.id !== id).map((ticket) => (
            <tr
              key={ticket.id}
              className="border-b border-slate-600 hover:bg-slate-600"
              onClick={() => handleCheckboxChange(ticket.id)}
            >
              <td className="flex justify-center p-3">
                <input
                  className="w-6 h-6"
                  type="checkbox"
                  value={ticket.id}
                  checked={selectedTickets.some(selected => selected.id === ticket.id)}
                />
              </td>
              <td className="p-2">{ticket.title}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface Props {
  tickets: PropsValue<TicketAbsData[]>;
}

function TicketListModal(props: Props) {
  const isOpen = useTicketListModalStore((state) => state.isOpen());
  const closeModal = useTicketListModalStore((state) => state.closeModal);

  const [_tickets, setTickets] = props.tickets;
  const [ticketList, setTicketList] = useState<TicketData[] | null>(null);

  useEffect(() => {
    if (!isOpen)  return;

    getTicketList()
      .then((data) => {
        setTicketList(data);
      }).catch((error) => {
        console.error("Error fetching ticket list:", error);
      });
  }, [isOpen]);


  if (!isOpen || !ticketList) { return null; }
  
  return (
  <div className="fixed inset-0 z-50 flex items-center justify-center">
    <div
      className="fixed inset-0 bg-black opacity-50"
      onClick={closeModal}
    ></div>
    <div className="bg-slate-800 rounded-lg z-10 w-[1200px] overflow-y-auto text-xl">
      <div className="bg-slate-900 rounded-t-lg p-3 text-2xl font-bold">
        アセットファイル選択
      </div>

      <TicketList ticketList={ticketList} tickets={props.tickets} />

      <div className="flex justify-between p-3">
        <CustomButton
          className="p-2 rounded-lg"
          type="secondary"
          onClick={() => setTickets([])}
        >
          選択解除
        </CustomButton>
        <CustomButton
          className="p-2 rounded-lg"
          type="primary"
          onClick={closeModal}
        >
          選択
        </CustomButton>
      </div>
    </div>
  </div>
  );
}

export default TicketListModal;