import { call, put, takeLatest } from 'redux-saga/effects';
import { FETCH_DOCTORS_REQUEST, fetchDoctorsSuccess, fetchDoctorsFailure } from '../actions/doctorsActions';
import { fetchDoctors } from '../../api';

function* fetchDoctorsSaga() {
  try {
    const response = yield call(fetchDoctors);
    yield put(fetchDoctorsSuccess(response.data));
  } catch (error) {
    yield put(fetchDoctorsFailure(error.message));
  }
}

export default function* doctorsSaga() {
  yield takeLatest(FETCH_DOCTORS_REQUEST, fetchDoctorsSaga);
}
