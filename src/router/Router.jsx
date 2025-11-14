import { Routes, Route } from "react-router-dom";

import { Home } from "../pages/home/Home";
import { FrontendLayout } from "../layouts/FrontendLayout";
import { AddCity } from "../pages/City/AddCity";
import { UpdateCity } from "../pages/City/UpdateCity";
import { CitiesList } from "../pages/City/CitiesList";
import { AddCountry } from "../pages/country/AddCountry";
import { UpdateCountry } from "../pages/country/UpdateCountry";
import { CountriesList } from "../pages/country/CountriesList";
import { DocterList } from "../pages/docter/DocterList";
import { AddNewDocter } from "../pages/docter/AddNewDocter";
import { UpdateDocter } from "../pages/docter/UpdateDocter";
import { DocterProfile } from "../pages/docter/DocterProfile";
import { UsersList } from "../pages/user/UsersList";
import { UpdateUser } from "../pages/user/UpdateUser";
import { PatientList } from "../pages/patient/PatientList";
import { TimeSlout } from "../pages/docter/TimeSlout";
import { PatientProfile } from "../pages/patient/PatientProfile";
import { AddPatient } from "../pages/patient/AddPatient";
import { UpdatePatient } from "../pages/patient/UpdatePatient";
import { PaymentModesList } from "../pages/paymentModes/PaymentModesList";
import { UpdatePayamentModes } from "../pages/paymentModes/UpdatePayamentModes";
import { AddPaymentModes } from "../pages/paymentModes/AddPaymentModes";
import { AddTimeSlot } from "../pages/timeSlot/AddTimeSlot";
import { ListOFTimeSlote } from "../pages/timeSlot/ListOFTimeSlote";
import { UpdateTimeSlote } from "../pages/timeSlot/UpdateTimeSlote";
import { Consultation_CategoryList } from "../pages/consultation_Category/Consultation_CategoryList";
import { UpdateConsultation_CategoryList } from "../pages/consultation_Category/UpdateConsultation_CategoryList";
import { AddConsultation_CategoryList } from "../pages/consultation_Category/AddConsultation_CategoryList";

import { UserSingUp } from "../pages/user/UserSingUp";
import { AddLanguages } from "../pages/languages/AddLanguages";
import { UpdateLanguages } from "../pages/languages/UpdateLanguages";
import { LanguagesList } from "../pages/languages/LanguagesList";
import { DashboardLayoute } from "../layouts/DashboardLayoute";
import { UsersLogin } from "../pages/user/UsersLogin";
import { PatientNotificationsList } from "../pages/notifications/PatientNotificationsList";

import { AppointmentsCallender } from "../pages/appointments/AppointmentsCallender";
import { AppointmentsList } from "../pages/appointments/AppointmentsList";
import { DocterNotificationsList } from "../pages/notifications/DocterNotificationsList";
import { FeedBack } from "../pages/feedback/FeedBack";
import { DoctorsFilter } from "../pages/reportFilters/DoctorsFilter";
import { FromDateandToDateFilter } from "../pages/reportFilters/FromDateandToDateFilter";
import { AnalyzeTrends } from "../pages/reports/AnalyzeTrends";
import { BusinessGenerated } from "../pages/reports/BusinessGenerated";
import { ConsultationAnalysisTimeAvg } from "../pages/reports/ConsultationAnalysisTimeAvg";
import { Demographics } from "../pages/reports/Demographics";
import { DoctorConflicts } from "../pages/reports/DoctorConflicts";
import { DoctorsPayments } from "../pages/reports/DoctorsPayments";
import { FinancialRevenue } from "../pages/reports/FinancialRevenue";
// import { IdentifyPeakusagetimes } from "../pages/reports/IdentifyPeakusagetimes";
import { PatientConflicts } from "../pages/reports/PatientConflicts";
import { PatientPayments } from "../pages/reports/PatientPayments";
import { PeriodicalAppointments } from "../pages/reports/PeriodicalAppointments";
import { IdentifyPeakusagetimes } from "../pages/reports/IdentifyPeakusagetimes";
import { TimeAvg } from "../pages/reports/TimeAvg";
export const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<FrontendLayout />}>
        <Route path="/signup" element={<UserSingUp />} />
        <Route index element={<Home />} />
        <Route path="docter" element={<DocterList />} />
        <Route path="docterProfile/:id" element={<DocterProfile />} />
        <Route path="/updateDocter/:id" element={<UpdateDocter />} />
        <Route path="addNewDocter" element={<AddNewDocter />} />
        <Route path="addCity" element={<AddCity />} />
        <Route path="updateCity/:id" element={<UpdateCity />} />
        <Route path="cities" element={<CitiesList />} />
        <Route path="addCountry" element={<AddCountry />} />
        <Route path="updateCountry/:id" element={<UpdateCountry />} />
        <Route path="countries" element={<CountriesList />} />
        <Route path="user" element={<UsersList />} />
        <Route path="updateUser" element={<UpdateUser />} />
        <Route path="patientList" element={<PatientList />} />
        <Route path="patientProfile/:id" element={<PatientProfile />} />
        <Route path="addPatient" element={<AddPatient />} />
        <Route path="/updatePatient/:id" element={<UpdatePatient />} />
        <Route path="time_slot" element={<TimeSlout />} />
        <Route path="paymentModeList" element={<PaymentModesList />} />
        <Route path="updatePyamentMode/:id" element={<UpdatePayamentModes />} />
        <Route path="addPyamentModeLit" element={<AddPaymentModes />} />
        <Route path="addTimeSlot" element={<AddTimeSlot />} />
        <Route path="updateTimeSlot/:id" element={<UpdateTimeSlote />} />
        <Route path="timeSloteList" element={<ListOFTimeSlote />} />
        <Route path="addLanguage" element={<AddLanguages />} />
        <Route path="updateLanguage/:id" element={<UpdateLanguages />} />
        <Route path="languageList" element={<LanguagesList />} />

        <Route
          path="addConsultationCategory"
          element={<AddConsultation_CategoryList />}
        />

        <Route
          path="UpdateConsultationCategory/:id"
          element={<UpdateConsultation_CategoryList />}
        />
        <Route
          path="ConsultationCategoryList"
          element={<Consultation_CategoryList />}
        />
        <Route
          path="docterNotification"
          element={<DocterNotificationsList />}
        />
        <Route
          path="patientNotificationList"
          element={<PatientNotificationsList />}
        />
        <Route
          path="appointmentCallender"
          element={<AppointmentsCallender />}
        />
        <Route path="appointmentList" element={<AppointmentsList />} />
        <Route path="feedback" element={<FeedBack />} />
        <Route path="doctorsFilter" element={<DoctorsFilter />} />
        <Route path="dateFilter" element={<FromDateandToDateFilter />} />
        <Route path="analyzeTrends" element={<AnalyzeTrends />} />
        <Route path="bussinessGenerate" element={<BusinessGenerated />} />
        <Route
          path="consultationAnalysis"
          element={<ConsultationAnalysisTimeAvg />}
        />
        <Route path="demographics" element={<Demographics />} />
        <Route path="docterConflict" element={<DoctorConflicts />} />
        <Route path="docterPayments" element={<DoctorsPayments />} />
        <Route path="financialRevenue" element={<FinancialRevenue />} />
        <Route path="IdentitifyPeackhr" element={<IdentifyPeakusagetimes />} />
        <Route path="patientConflict" element={<PatientConflicts />} />
        <Route path="patientPayments" element={<PatientPayments />} />
        <Route path="periodical" element={<PeriodicalAppointments />} />
        <Route path="timeAvg" element={<TimeAvg />} />
      </Route>

      <Route path="/admin" element={<DashboardLayoute />}>
        <Route path="login" element={<UsersLogin />} />
      </Route>
    </Routes>
  );
};
