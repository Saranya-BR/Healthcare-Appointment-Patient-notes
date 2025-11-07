import { call, put, takeLatest, delay } from 'redux-saga/effects';
import {SAVE_DRAFT_REQUEST, SAVE_DRAFT_SUCCESS, SAVE_DRAFT_FAILURE,PUBLISH_APPOINTMENT_REQUEST, PUBLISH_APPOINTMENT_SUCCESS, PUBLISH_APPOINTMENT_FAILURE,UPDATE_STATUS} from '../actions/appointmentsActions';
import { saveDraft, publishAppointment, getAppointmentStatus } from '../../api';

// Save Draft
function* saveDraftSaga(action) {
  try {
    const response = yield call(saveDraft, action.payload);
    yield put({ type: SAVE_DRAFT_SUCCESS, payload: response.data });
  } catch (error) {
    yield put({ type: SAVE_DRAFT_FAILURE, payload: error.message });
  }
}

// Publish Appointment with Optimistic Update + Polling
function* publishAppointmentSaga(action) {
  try {
    // Optimistic update: immediately show pending
    yield put({ type: PUBLISH_APPOINTMENT_SUCCESS, payload: { ...action.payload, status: 'pending' } });

    // Call API
    const response = yield call(publishAppointment, action.payload);
    const appointmentId = response.data.id;

    // Poll backend for status every 5s until confirmed/rejected
    let done = false;
    let attempts = 0;
    while (!done && attempts < 5) {
      const statusResp = yield call(getAppointmentStatus, appointmentId);
      if (['confirmed', 'rejected'].includes(statusResp.data.status)) {
        yield put({ type: UPDATE_STATUS, payload: { id: appointmentId, status: statusResp.data.status } });
        done = true;
      } else {
        yield delay(5000);
        attempts++;
      }
    }
  } catch (error) {
    yield put({ type: PUBLISH_APPOINTMENT_FAILURE, payload: error.message });
  }
}

export default function* appointmentsSaga() {
  yield takeLatest(SAVE_DRAFT_REQUEST, saveDraftSaga);
  yield takeLatest(PUBLISH_APPOINTMENT_REQUEST, publishAppointmentSaga);
}
