import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navbar
      "nav.home": "Home",
      "nav.rides": "Rides",
      "nav.about": "About",
      "nav.blog": "Blog",
      "nav.contact": "Contact",
      "nav.signin": "Sign In",
      "nav.getstarted": "Get Started",
      
      // Home
      "home.title": "Share Rides, Save Money, Save Planet",
      "home.subtitle": "Join RideTogether - The smart way to travel together",
      "home.search": "Search Rides",
      "home.offer": "Offer Ride",
      
      // Rides
      "rides.search": "Search for Rides",
      "rides.from": "From",
      "rides.to": "To",
      "rides.date": "Date",
      "rides.time": "Time",
      "rides.transport": "Transport",
      "rides.searchbtn": "Search Rides",
      "rides.book": "Book Ride",
      "rides.noresults": "No rides found",
      
      // Dashboard
      "dash.welcome": "Welcome",
      "dash.mybookings": "My Bookings",
      "dash.upcoming": "Upcoming Rides",
      "dash.completed": "Completed Rides",
      "dash.totalspent": "Total Spent",
      "dash.markComplete": "Mark as Complete",
      
      // Common
      "common.loading": "Loading...",
      "common.error": "Error",
      "common.success": "Success",
      "common.cancel": "Cancel",
      "common.confirm": "Confirm",
      "common.close": "Close",
      "common.save": "Save",
      "common.delete": "Delete",
      "common.edit": "Edit"
    }
  },
  hi: {
    translation: {
      // Navbar
      "nav.home": "होम",
      "nav.rides": "राइड्स",
      "nav.about": "हमारे बारे में",
      "nav.blog": "ब्लॉग",
      "nav.contact": "संपर्क करें",
      "nav.signin": "साइन इन",
      "nav.getstarted": "शुरू करें",
      
      // Home
      "home.title": "राइड शेयर करें, पैसे बचाएं, पर्यावरण बचाएं",
      "home.subtitle": "RideTogether में शामिल हों - एक साथ यात्रा करने का स्मार्ट तरीका",
      "home.search": "राइड खोजें",
      "home.offer": "राइड ऑफर करें",
      
      // Rides
      "rides.search": "राइड खोजें",
      "rides.from": "कहाँ से",
      "rides.to": "कहाँ तक",
      "rides.date": "तारीख",
      "rides.time": "समय",
      "rides.transport": "वाहन",
      "rides.searchbtn": "राइड खोजें",
      "rides.book": "राइड बुक करें",
      "rides.noresults": "कोई राइड नहीं मिली",
      
      // Dashboard
      "dash.welcome": "स्वागत है",
      "dash.mybookings": "मेरी बुकिंग",
      "dash.upcoming": "आगामी राइड्स",
      "dash.completed": "पूर्ण राइड्स",
      "dash.totalspent": "कुल खर्च",
      "dash.markComplete": "पूर्ण के रूप में चिह्नित करें",
      
      // Common
      "common.loading": "लोड हो रहा है...",
      "common.error": "त्रुटि",
      "common.success": "सफलता",
      "common.cancel": "रद्द करें",
      "common.confirm": "पुष्टि करें",
      "common.close": "बंद करें",
      "common.save": "सहेजें",
      "common.delete": "हटाएं",
      "common.edit": "संपादित करें"
    }
  },
  es: {
    translation: {
      // Navbar
      "nav.home": "Inicio",
      "nav.rides": "Viajes",
      "nav.about": "Acerca de",
      "nav.blog": "Blog",
      "nav.contact": "Contacto",
      "nav.signin": "Iniciar Sesión",
      "nav.getstarted": "Empezar",
      
      // Home
      "home.title": "Comparte Viajes, Ahorra Dinero, Salva el Planeta",
      "home.subtitle": "Únete a RideTogether - La forma inteligente de viajar juntos",
      "home.search": "Buscar Viajes",
      "home.offer": "Ofrecer Viaje",
      
      // Rides
      "rides.search": "Buscar Viajes",
      "rides.from": "Desde",
      "rides.to": "Hasta",
      "rides.date": "Fecha",
      "rides.time": "Hora",
      "rides.transport": "Transporte",
      "rides.searchbtn": "Buscar Viajes",
      "rides.book": "Reservar Viaje",
      "rides.noresults": "No se encontraron viajes",
      
      // Dashboard
      "dash.welcome": "Bienvenido",
      "dash.mybookings": "Mis Reservas",
      "dash.upcoming": "Viajes Próximos",
      "dash.completed": "Viajes Completados",
      "dash.totalspent": "Total Gastado",
      "dash.markComplete": "Marcar como Completado",
      
      // Common
      "common.loading": "Cargando...",
      "common.error": "Error",
      "common.success": "Éxito",
      "common.cancel": "Cancelar",
      "common.confirm": "Confirmar",
      "common.close": "Cerrar",
      "common.save": "Guardar",
      "common.delete": "Eliminar",
      "common.edit": "Editar"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('language') || 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
