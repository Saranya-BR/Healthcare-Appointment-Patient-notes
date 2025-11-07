import { combineReducers } from 'redux';
import doctorsReducer from './doctors';
import appointmentsReducer from './appointments';

export default combineReducers({
  doctors: doctorsReducer,
  appointments: appointmentsReducer,
});
