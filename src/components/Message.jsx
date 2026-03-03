export default function Message({ username }) {
  return username ? (
    <h2 className="message">Well Hello {username}</h2>
  ) : (
    <h2>No Username...</h2>
  );
}
