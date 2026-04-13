import kalashPhoto from './assets/kalash.jpg';
import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom';
import './App.css';
const studentsData = [
  {
    id: 1,
    name: 'Kalash Soni',
    role: 'Software Engineer',
    company: 'Flipkart',
    email: 'kalash@pixelcraft.in',
    phone: '98765 40000',
    location: 'Mumbai',
    photo: kalashPhoto,
  },

  {
    id: 2,
    name: 'Kalash Soni',
    role: 'Full Stack Developer',
    company: 'Deloitte',
    email: 'kai@fullstack.io',
    phone: '87654 30000',
    location: 'Bangalore',
    photo: kalashPhoto,
  },

  {
    id: 3,
    name: 'Kalash Soni',
    role: 'Photographer',
    company: 'Flipkart',
    email: 'kia@insight.co',
    phone: '76543 20000',
    location: 'Delhi',
    photo: kalashPhoto,
  },

  {
    id: 4,
    name: 'Kalash Soni',
    role: 'Brand Strategist',
    company: 'Narrative Agency',
    email: 'kia@strategist.in',
    phone: '65432 10000',
    location: 'Pune',
    photo: kalashPhoto,
  },
]

const Navbar = () => (
  <nav className="navbar">
    <h2>Student Profile Card</h2>
  </nav>
);

const Home = () => (
  <div className="card-container">
    {studentsData.map((student) => (
      <div className="card" key={student.id}>
        <img src={student.photo} alt={student.name} className="card-image" />  {/* ← add this */}
        <h3>{student.name}</h3>
        <p>{student.role}</p>
        <p>{student.company}</p>
        <Link to={`/student/${student.id}`} className="btn">View Details</Link>
      </div>
    ))}
  </div>
);

const StudentDetail = () => {
  const { id } = useParams();
  const student = studentsData.find(s => s.id === parseInt(id));

  if (!student) return <h2>Student not found</h2>;

  return (
    <div className="student-detail">
      <img src={student.photo} alt={student.name} className="student-image" />  {/* ← add this */}
      <h2>{student.name}</h2>
      <p><strong>Role:</strong> {student.role}</p>
      <p><strong>Company:</strong> {student.company}</p>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Phone:</strong> {student.phone}</p>
      <p><strong>Location:</strong> {student.location}</p>
      <br />
      <Link to="/" className="btn">Back to Home</Link>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/student/:id" element={<StudentDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;