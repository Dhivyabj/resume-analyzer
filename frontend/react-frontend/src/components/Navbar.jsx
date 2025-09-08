import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav>
      <Link to="/">Upload</Link>
      <Link to="/history">History</Link>
    </nav>
  );
}