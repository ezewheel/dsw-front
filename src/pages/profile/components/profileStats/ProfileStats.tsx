import { useState } from "react";
import { FaCalendarAlt, FaCommentDots, FaUserFriends } from "react-icons/fa";
import type { FollowList } from "../../../../api/follow";
import type { UserDetail, UserProfile } from "../../../../api/user";
import { formatCount, formatDate } from "../../../../utils/format";
import FollowListModal from "../followListModal/FollowListModal";
import "./ProfileStats.css";

type ProfileStatsProps = {
  user: UserDetail | UserProfile;
  onUnfollow?: () => void;
};

const ProfileStats = ({ user, onUnfollow }: ProfileStatsProps) => {
  const [openList, setOpenList] = useState<FollowList | null>(null);

  return (
    <>
      <ul className="profile-stats">
        <li className="profile-stats-item">
          <FaCommentDots className="profile-stats-icon" aria-hidden="true" />
          {formatCount(user.interactionsCount, "reseña", "reseñas")}
        </li>
        <li className="profile-stats-item">
          <FaUserFriends className="profile-stats-icon" aria-hidden="true" />
          <button
            type="button"
            className="profile-stats-link"
            onClick={() => setOpenList("followers")}
          >
            {formatCount(user.followersCount, "seguidor", "seguidores")}
          </button>
          ·
          <button
            type="button"
            className="profile-stats-link"
            onClick={() => setOpenList("following")}
          >
            {formatCount(user.followingCount, "seguido", "seguidos")}
          </button>
        </li>
        <li className="profile-stats-item">
          <FaCalendarAlt className="profile-stats-icon" aria-hidden="true" />
          Miembro desde el {formatDate(user.createdAt)}
        </li>
      </ul>
      {openList && (
        <FollowListModal
          userId={user.id}
          list={openList}
          onUnfollow={onUnfollow}
          onClose={() => setOpenList(null)}
        />
      )}
    </>
  );
};

export default ProfileStats;
