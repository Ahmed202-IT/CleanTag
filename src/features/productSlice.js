export const ADD_SERVICE="ADD_SERVICE"
export const UPDATE_SERVICE="UPDATE_SERVICE"
export const DELETE_SERVICE="DELETE_SERVICE"
export const ADD_ARTICLE="ADD_ARTICLE"
export const UPDATE_ARTICLE="UPDATE_ARTICLE"
export const DELETE_ARTICLE="DELETE_ARTICLE"
export const UPDATE_STATUS="UPDATE_STATUS"
export const UPDATE_PROFILE = "UPDATE_PROFILE"
export const UPDATE_PRIX="UPDATE_PRIX"

export function addService(newService) {
    return { type: ADD_SERVICE, payload: newService };
}

export function updateService(updatedService) {
    return { type: UPDATE_SERVICE, payload: updatedService };
}

export function deleteService(serviceId) {
    return { type: DELETE_SERVICE, payload: serviceId };
}


export function addArticle(newArticle) {
    return { type: ADD_ARTICLE, payload: newArticle };
}

export function updateArticle(updatedArticle) {
    return { type: UPDATE_ARTICLE, payload: updatedArticle };
}

export function deleteArticle(articleId) {
    return { type: DELETE_ARTICLE, payload: articleId };
}


export function updateStatus(newStatus) {
    return { type: UPDATE_STATUS, payload: newStatus };
}

export function updatePrix(newPriceData) {
    return { type: UPDATE_PRIX, payload: newPriceData };
}

export function updateProfile(userData) {
    return { type: UPDATE_PROFILE, payload: userData };
}



const initState = {service: [],article: [],status: "",prix: [],profil: null}
    

export default function DachReducer(state = initState, action) {
    switch (action.type) {
        
        // --- SERVICES ---
        case ADD_SERVICE:
            return { ...state, service: [...state.service, action.payload] };
        
        case UPDATE_SERVICE:
            return {
                ...state,
                service: state.service.map(s => s.id === action.payload.id ? action.payload : s)
            };
        
        case DELETE_SERVICE:
            return {
                ...state,
                service: state.service.filter(s => s.id !== action.payload)
            };

        // --- ARTICLES ---
        case ADD_ARTICLE:
            return { ...state, article: [...state.article, action.payload] };
            
        case UPDATE_ARTICLE:
            return {
                ...state,
                article: state.article.map(a => a.id === action.payload.id ? action.payload : a)
            };
            
        case DELETE_ARTICLE:
            return {
                ...state,
                article: state.article.filter(a => a.id !== action.payload)
            };

        // --- OTHER ---
        case UPDATE_STATUS:
            return { ...state, status: action.payload };

        case UPDATE_PRIX:
            return { 
                ...state, 
                prix: state.prix.map(p => p.id === action.payload.id ? action.payload : p) 
            };

        case UPDATE_PROFILE:
            return { ...state, profil: action.payload };

        default:
            return state;
    }
}