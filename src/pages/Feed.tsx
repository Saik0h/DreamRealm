import { useFeedQuery } from "../hooks/useFeedQuery";

const Feed = () => {
  const { data } = useFeedQuery();
  return (
    <section>
      <h1>Feed Page</h1>
      <div>
        {data ? (
          data.map((item) => {
            return <div key={item.id}>{item.content}</div>;
          })
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </section>
  );
};

export default Feed;
