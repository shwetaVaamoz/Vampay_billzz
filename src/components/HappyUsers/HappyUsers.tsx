import type React from "react";
import Character1 from "../../assets/Character1.svg";
import Character2 from "../../assets/Character2.svg";
import Character3 from "../../assets/Character3.svg";
import Character4 from "../../assets/Character4.svg";

interface HappyUsersProps {
  ptag?: string;
}

const contributors = [
  { avatarUrl: Character1, handle: "char1" },
  { avatarUrl: Character2, handle: "char2" },
  { avatarUrl: Character3, handle: "char3" },
  { avatarUrl: Character4, handle: "char4" },
];

const HappyUsers: React.FC<HappyUsersProps> = ({ ptag }) => {
  return (
    <div className="flex items-center justify-center gap-4 font-semibold text-base">
      <div className="flex items-center">
        {contributors.map((user, index) => (
          <img
            key={index}
            src={user.avatarUrl}
            alt={user.handle}
            className={`inline-block h-9 w-9 rounded-full box-content  ${
              index === 0 ? "ml-0" : "-ml-3"
            }`}
            style={{ zIndex: contributors.length - index }}
          />
        ))}
      </div>
      <div className="">
        {ptag && <p className="m-2 text-center"> {ptag}</p>}
      </div>
    </div>
  );
};

export default HappyUsers;
