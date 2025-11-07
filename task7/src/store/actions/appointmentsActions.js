// Action types
export const SAVE_DRAFT_REQUEST = 'SAVE_DRAFT_REQUEST';
export const SAVE_DRAFT_SUCCESS = 'SAVE_DRAFT_SUCCESS';
export const SAVE_DRAFT_FAILURE = 'SAVE_DRAFT_FAILURE';

export const PUBLISH_APPOINTMENT_REQUEST = 'PUBLISH_APPOINTMENT_REQUEST';
export const PUBLISH_APPOINTMENT_SUCCESS = 'PUBLISH_APPOINTMENT_SUCCESS';
export const PUBLISH_APPOINTMENT_FAILURE = 'PUBLISH_APPOINTMENT_FAILURE';

export const UPDATE_STATUS = 'UPDATE_STATUS';
export const SAVE_NOTES_REQUEST = 'SAVE_NOTES_REQUEST';
export const SAVE_NOTES_SUCCESS = 'SAVE_NOTES_SUCCESS';
export const SAVE_NOTES_FAILURE = 'SAVE_NOTES_FAILURE';

export const CREATE_DRAFT = 'CREATE_DRAFT';
export const REMOVE_DRAFT = 'REMOVE_DRAFT'; // New

// Action creators
export const saveDraftRequest = (draft) => ({
  type: SAVE_DRAFT_REQUEST,
  payload: draft,
});

export const publishAppointmentRequest = (appointment) => ({
  type: PUBLISH_APPOINTMENT_REQUEST,
  payload: appointment,
});

export const updateStatus = (id, status) => ({
  type: UPDATE_STATUS,
  payload: { id, status },
});

export const createDraft = (draft) => ({
  type: CREATE_DRAFT,
  payload: draft,
});

// New action for removing draft
export const removeDraft = (index) => ({
  type: REMOVE_DRAFT,
  payload: index,
});
