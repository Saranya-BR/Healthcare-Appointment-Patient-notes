import {
  SAVE_DRAFT_REQUEST,
  SAVE_DRAFT_SUCCESS,
  SAVE_DRAFT_FAILURE,
  PUBLISH_APPOINTMENT_REQUEST,
  PUBLISH_APPOINTMENT_SUCCESS,
  PUBLISH_APPOINTMENT_FAILURE,
  UPDATE_STATUS,
  CREATE_DRAFT,
  REMOVE_DRAFT,
} from '../actions/appointmentsActions';

const initialState = {
  drafts: [],
  appointments: [],
  myAppointments: [],
  loading: false,
  error: null,
};

const appointmentsReducer = (state = initialState, action) => {
  switch (action.type) {
    case SAVE_DRAFT_REQUEST:
      return { ...state, loading: true, error: null };
    case SAVE_DRAFT_SUCCESS:
      return { ...state, loading: false, drafts: [...state.drafts, action.payload] };
    case SAVE_DRAFT_FAILURE:
      return { ...state, loading: false, error: action.payload };

    case PUBLISH_APPOINTMENT_REQUEST:
      return { ...state, loading: true, error: null };
    case PUBLISH_APPOINTMENT_SUCCESS:
      // Remove published draft automatically
      return {
        ...state,
        loading: false,
        drafts: state.drafts.filter(d => d !== action.payload),
        appointments: [...state.appointments, { ...action.payload, status: 'pending' }],
      };
    case PUBLISH_APPOINTMENT_FAILURE:
      return { ...state, loading: false, error: action.payload };

    case UPDATE_STATUS:
      return {
        ...state,
        appointments: state.appointments.map(a =>
          a.id === action.payload.id ? { ...a, status: action.payload.status } : a
        ),
      };

    case CREATE_DRAFT:
      return { ...state, drafts: [...state.drafts, action.payload] };

    case REMOVE_DRAFT:
      const updatedDrafts = [...state.drafts];
      updatedDrafts.splice(action.payload, 1);
      return { ...state, drafts: updatedDrafts };

    default:
      return state;
  }
};

export default appointmentsReducer;
