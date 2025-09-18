import SearchBar from "../components/SearchBar";

const Home = () => {
  return (
    <div>
      <SearchBar />
      <h1 className="text-3xl font-bold">Welcome to DreamRealm</h1>
      <p className="mt-4 text-lg">
        Your journey into the world of dreams begins here.
      </p>
    </div>
  );
};

export default Home;
