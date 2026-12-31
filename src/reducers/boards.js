import {
  CHANGE_CREATE_BOARD_FORM_STATUS,
  CHANGE_BACKGROUND_OPTIONS,
  CHANGE_CREATE_BOARD_TITLE,
  CHANGE_CREATE_BOARD_BACKGROUND,
  RECEIVED_LATEST_SIX_PHOTOS,
  RECEIVED_LATEST_PHOTOS,
  REMOVE_LATEST_PHOTOS,
  RECEIVED_QUERY_PHOTOS,
  CHANGE_QUERY_PHOTOS_SEARCH_TERM,
  REMOVE_QUERY_PHOTOS,
} from '../constants';

// CreateBoardForm component shouldn't be visible
const initialState = {
  isFormOpen: false,
  isBackgroundOptionsOpen: false,
  title: '',
  currentBackground: {
    backgroundImage: {
      thumbnail: '',
      regular: '',
    },
  },
  latestSixPhotos: [],
  latestPhotos: {
    photos: [],
    page: 0,
  },
  queryPhotos: {
    photos: [],
    searchTerm: '',
    page: 0,
  },
};

const boardsReducer = (state = initialState, action) => {
  switch (action.type) {
    case CHANGE_CREATE_BOARD_FORM_STATUS:
      return {
        ...state,
        isFormOpen: action.payload,
      };
    case CHANGE_BACKGROUND_OPTIONS:
      return {
        ...state,
        isBackgroundOptionsOpen: action.newStatus,
      };
    case CHANGE_CREATE_BOARD_TITLE:
      return {
        ...state,
        title: action.newTitle,
      };
    case CHANGE_CREATE_BOARD_BACKGROUND:
      return {
        ...state,
        currentBackground: action.newCreateBoardBackground,
      };
    case RECEIVED_LATEST_SIX_PHOTOS:
      return {
        ...state,
        currentBackground: {
          backgroundImage: {
            thumbnail: `url(${action.data[0].urls.thumb})`,
            regular: `url(${action.data[0].urls.regular})`,
          },
        },
        latestSixPhotos: [...action.data],
      };
    case RECEIVED_LATEST_PHOTOS:
      // prevent any photos with the same id
      const photoIds = new Set(state.latestPhotos.photos.map(p => p.id));
      const newPhotos = action.latestPhotos.filter(p => !photoIds.has(p.id));
      const newState = [...state.latestPhotos.photos, ...newPhotos];
      return {
        ...state,
        latestPhotos: {
          photos: newState,
          page: state.latestPhotos.page + 1,
        },
      };
    case REMOVE_LATEST_PHOTOS:
      return {
        ...state,
        latestPhotos: {
          photos: [],
          page: 0,
        },
      };
    case RECEIVED_QUERY_PHOTOS:
      const queryPhotoIds = new Set(state.queryPhotos.photos.map(p => p.id));
      const queryNewPhotos = action.queryPhotos.filter(p => !queryPhotoIds.has(p.id));
      const queryNewState = [...state.queryPhotos.photos, ...queryNewPhotos];
      return {
        ...state,
        queryPhotos: {
          ...state.queryPhotos,
          photos: queryNewState,
          page: state.queryPhotos.page + 1,
        },
      };
    case REMOVE_QUERY_PHOTOS:
      return {
        ...state,
        queryPhotos: {
          photos: [],
          searchTerm: state.queryPhotos.searchTerm,
          page: 0,
        },
      };
    case CHANGE_QUERY_PHOTOS_SEARCH_TERM:
      return {
        ...state,
        queryPhotos: {
          ...state.queryPhotos,
          searchTerm: action.searchTerm,
        },
      };
    default:
      return state;
  }
};

export default boardsReducer;
