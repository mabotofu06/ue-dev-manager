import { useLoadingModalStore } from "../_store/loadingModalStore";

function LoadingModal() {
  const isLoading = useLoadingModalStore((state) => state.isLoading());

  if (!isLoading) {
    return null;
  }

  return (
  <div className="fixed inset-0 z-50 flex items-center justify-center">
    <div className="fixed inset-0 bg-black opacity-50"></div>
    <div className="flex items-center justify-center bg-slate-800 rounded-lg z-10 w-[200px] h-[200px]">
      Loading...
    </div>
  </div>
  );
}

export default LoadingModal;