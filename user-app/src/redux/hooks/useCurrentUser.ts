import { useSelector } from 'react-redux';
import { RootState } from 'redux/store/store';
import { currentUserType } from 'type/usersTypes';


// Define the custom hook
const useCurrentUser = (): currentUserType | null => {
  // Use useSelector to get the current user from the Redux store
  const currentUser = useSelector((state: RootState) => state.currentUser);
  return currentUser;
};

export default useCurrentUser;
