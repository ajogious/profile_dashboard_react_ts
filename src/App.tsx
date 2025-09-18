import ProfileCard from "./components/ProfileCard";

const users = [
  {
    name: "Alice Johnson",
    age: 25,
    hobby: "Photography",
    bio: "Loves capturing life through the lens.",
    avatar: "https://i.pravatar.cc/150?img=32",
  },
  {
    name: "Michael Lee",
    age: 30,
    hobby: "Cycling",
    bio: "Weekend warrior on two wheels.",
    avatar: "https://i.pravatar.cc/150?img=12",
  },
  {
    name: "Sophia Brown",
    age: 28,
    hobby: "Gaming",
    bio: "Competitive gamer and streamer.",
    avatar: "https://i.pravatar.cc/150?img=45",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 container mx-auto">
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {users.map((user, index) => (
          <ProfileCard
            key={index}
            name={user.name}
            age={user.age}
            hobby={user.hobby}
            bio={user.bio}
            avatar={user.avatar}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
