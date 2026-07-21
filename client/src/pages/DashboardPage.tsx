import Button from "../components/ui/Button.tsx";

const DashboardPage = () => {
  return (
    <div>
      <h2 className="text-4xl font-bold">
        Dashboard
      </h2>

      <p className="mt-4 text-slate-400">
        Welcome to TournamentPro 🚀
      </p>

      <Button className="mt-6">
        Create Tournament
      </Button>
    </div>
  );
};

export default DashboardPage;