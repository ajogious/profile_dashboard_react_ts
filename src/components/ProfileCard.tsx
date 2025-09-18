import { useState } from "react";

type ProfileCardProps = {
  name: string;
  age: number;
  hobby: string;
  bio: string;
  avatar: string;
};

const ProfileCard = ({ name, age, hobby, bio, avatar }: ProfileCardProps) => {
  const [userAge, setUserAge] = useState(age);

  const handleIncreaseAge = () => setUserAge(userAge + 1);
  const handleResetAge = () => setUserAge(age);

  return (
    <div className="bg-white shadow-md rounded-2xl p-4 flex items-center gap-4">
      <img src={avatar} alt={name} className="w-16 h-16 rounded-full" />
      <div>
        <h2 className="text-xl font-bold">{name}</h2>
        <p className="text-gray-600">
          <b>Age:</b> {userAge}
        </p>
        <p className="text-gray-500">
          <b>Hobby:</b> {hobby}
        </p>
        <p className="text-gray-500">
          <b>Bio:</b> {bio}
        </p>
        <button
          onClick={handleIncreaseAge}
          className="px-2 mt-2 me-2 py-1 text-sm bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          + Age
        </button>
        <button
          onClick={handleResetAge}
          className="px-2 mt-2 py-1 text-sm bg-amber-300 text-gray-700 rounded-md hover:bg-amber-400"
        >
          Reset Age
        </button>
      </div>
    </div>
  );
};

export default ProfileCard;
