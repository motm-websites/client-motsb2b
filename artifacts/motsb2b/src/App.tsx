import { type ReactNode, useEffect } from 'react';
import Lenis from 'lenis';

// Module-level ref so ScrollToTop can access the live Lenis instance
let globalLenis: Lenis | null = null;
import { CustomCursor } from '@/components/CustomCursor';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { HelmetProvider } from 'react-helmet-async';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import {
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';
import { AnimatePresence, motion } from 'framer-motion';

import { Layout } from '@/components/layout/Layout';
import { Home } from '@/pages/Home';
import { About } from '@/pages/About';
import { Services } from '@/pages/Services';
import { IndustriesListPage } from '@/pages/IndustriesListPage';
import { IndustryDetailPage } from '@/pages/IndustryDetailPage';
import { RegionDetailPage } from '@/pages/RegionDetailPage';
import { ServiceDetailPage } from '@/pages/ServiceDetailPage';
import { ResourcesPage } from '@/pages/ResourcesPage';
import { AboutSubPage } from '@/pages/AboutSubPage';
import { TermsPage } from '@/pages/TermsPage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { ThankYouPage } from '@/pages/ThankYouPage';
import { Work } from '@/pages/Work';
import { Insights } from '@/pages/Insights';
import { InsightsPostPage } from '@/pages/InsightsPostPage';
import { Contact } from '@/pages/Contact';
import { ContactModalProvider } from '@/hooks/useContactModal';
import PipelineGenerationForEngineeringFirmsPage from '@/pages/PipelineGenerationForEngineeringFirmsPage';
import B2bSalesOutsourcingIndiaPage from '@/pages/B2bSalesOutsourcingIndiaPage';
import B2bLeadGenerationForIndustrialCompaniesInIndiaPage from '@/pages/B2bLeadGenerationForIndustrialCompaniesInIndiaPage';
import B2bLeadGenerationForIndustrialCompaniesIndiaPage from '@/pages/B2bLeadGenerationForIndustrialCompaniesIndiaPage';
import B2bSalesStrategyForManufacturingCompaniesPage from '@/pages/B2bSalesStrategyForManufacturingCompaniesPage';
import IndustrialB2bPipelineBuildingPage from '@/pages/IndustrialB2bPipelineBuildingPage';
import LeadGenerationForMachiningCompaniesPage from '@/pages/LeadGenerationForMachiningCompaniesPage';
import IndustrialB2bSalesStrategyPage from '@/pages/IndustrialB2bSalesStrategyPage';
import B2bAppointmentSettingServicesForEngineeringProductsPage from '@/pages/B2bAppointmentSettingServicesForEngineeringProductsPage';
import SalesPipelineDevelopmentServicesForChemicalProcessingEquipmentCompaniesPage from '@/pages/SalesPipelineDevelopmentServicesForChemicalProcessingEquipmentCompaniesPage';
import AccountBasedMarketingServicesForChemicalProcessingEquipmentCompaniesPage from '@/pages/AccountBasedMarketingServicesForChemicalProcessingEquipmentCompaniesPage';
import AccountBasedMarketingServicesInRajkotPage from '@/pages/AccountBasedMarketingServicesInRajkotPage';
import IndustrialMarketingAndVisibilityServicesForAutomotiveComponentsCompaniesPage from '@/pages/IndustrialMarketingAndVisibilityServicesForAutomotiveComponentsCompaniesPage';
import AccountBasedMarketingServicesForIndustrialBusinessesInWestIndiaPage from '@/pages/AccountBasedMarketingServicesForIndustrialBusinessesInWestIndiaPage';
import B2bLeadGenerationForIndustrialCompaniesPage from '@/pages/B2bLeadGenerationForIndustrialCompaniesPage';
import B2bLeadGenerationForIndustrialBusinessesInIndiaPage from '@/pages/B2bLeadGenerationForIndustrialBusinessesInIndiaPage';
import B2bLeadGenerationServicesForForgingCompaniesPage from '@/pages/B2bLeadGenerationServicesForForgingCompaniesPage';
import WhatIsTheRuleOf7InB2bSalesPage from '@/pages/WhatIsTheRuleOf7InB2bSalesPage';
import B2bAppointmentSettingForIndustrialCompaniesPage from '@/pages/B2bAppointmentSettingForIndustrialCompaniesPage';
import SalesOutsourcingServicesForRecruitmentCompaniesInBengaluruPage from '@/pages/SalesOutsourcingServicesForRecruitmentCompaniesInBengaluruPage';
import B2bLeadGenerationServicesForLogisticsCompaniesInWestIndiaPage from '@/pages/B2bLeadGenerationServicesForLogisticsCompaniesInWestIndiaPage';
import B2bAppointmentSettingServicesForCybersecurityCompaniesInHyderabadPage from '@/pages/B2bAppointmentSettingServicesForCybersecurityCompaniesInHyderabadPage';
import DigitalVisibilityAndAuthorityServicesForCleantechCompaniesInNorthIndiaPage from '@/pages/DigitalVisibilityAndAuthorityServicesForCleantechCompaniesInNorthIndiaPage';
import AccountBasedMarketingServicesForProfessionalServicesFirmsInSouthIndiaPage from '@/pages/AccountBasedMarketingServicesForProfessionalServicesFirmsInSouthIndiaPage';
import MarketResearchAndAccountMappingServicesForStaffingCompaniesInNorthIndiaPage from '@/pages/MarketResearchAndAccountMappingServicesForStaffingCompaniesInNorthIndiaPage';
import B2bLeadGenerationServicesForHealthtechCompaniesInPunePage from '@/pages/B2bLeadGenerationServicesForHealthtechCompaniesInPunePage';
import DigitalVisibilityAndAuthorityServicesForSoftwareDevelopmentCompaniesInNoidaPage from '@/pages/DigitalVisibilityAndAuthorityServicesForSoftwareDevelopmentCompaniesInNoidaPage';
import SalesOutsourcingServicesForWarehousingCompaniesInNaviMumbaiPage from '@/pages/SalesOutsourcingServicesForWarehousingCompaniesInNaviMumbaiPage';
import B2bAppointmentSettingServicesForManagedServiceProvidersInChennaiPage from '@/pages/B2bAppointmentSettingServicesForManagedServiceProvidersInChennaiPage';
import AccountBasedMarketingServicesForTelecomCompaniesInKolkataPage from '@/pages/AccountBasedMarketingServicesForTelecomCompaniesInKolkataPage';
import MarketResearchAndAccountMappingServicesForProfessionalServicesFirmsInHyderabadPage from '@/pages/MarketResearchAndAccountMappingServicesForProfessionalServicesFirmsInHyderabadPage';
import SalesOutsourcingServicesForCleantechCompaniesInGujaratPage from '@/pages/SalesOutsourcingServicesForCleantechCompaniesInGujaratPage';
import AccountBasedMarketingServicesForSoftwareDevelopmentCompaniesInTelanganaPage from '@/pages/AccountBasedMarketingServicesForSoftwareDevelopmentCompaniesInTelanganaPage';
import B2bLeadGenerationServicesForCybersecurityCompaniesInKarnatakaPage from '@/pages/B2bLeadGenerationServicesForCybersecurityCompaniesInKarnatakaPage';
import B2bAppointmentSettingServicesForMedtechCompaniesInMaharashtraPage from '@/pages/B2bAppointmentSettingServicesForMedtechCompaniesInMaharashtraPage';
import MarketResearchAndAccountMappingServicesForAluminumCastingCompaniesInHyderabadPage from '@/pages/MarketResearchAndAccountMappingServicesForAluminumCastingCompaniesInHyderabadPage';
import DigitalVisibilityAndAuthorityServicesForMetalStampingCompaniesInMysuruPage from '@/pages/DigitalVisibilityAndAuthorityServicesForMetalStampingCompaniesInMysuruPage';
import B2bAppointmentSettingServicesForEvComponentManufacturersInPunePage from '@/pages/B2bAppointmentSettingServicesForEvComponentManufacturersInPunePage';
import B2bLeadGenerationServicesForPrecisionMachiningCompaniesInAurangabadPage from '@/pages/B2bLeadGenerationServicesForPrecisionMachiningCompaniesInAurangabadPage';
import SalesOutsourcingServicesForPackagingIndustryCompaniesInChennaiPage from '@/pages/SalesOutsourcingServicesForPackagingIndustryCompaniesInChennaiPage';
import B2bLeadGenerationServicesForBatteryManufacturersInGujaratPage from '@/pages/B2bLeadGenerationServicesForBatteryManufacturersInGujaratPage';
import B2bLeadGenerationServicesInVijayawadaPage from '@/pages/B2bLeadGenerationServicesInVijayawadaPage';
import SalesOutsourcingServicesForMachineBuildersPage from '@/pages/SalesOutsourcingServicesForMachineBuildersPage';
import B2bAppointmentSettingServicesInHowrahPage from '@/pages/B2bAppointmentSettingServicesInHowrahPage';
import AccountBasedMarketingServicesInAmritsarPage from '@/pages/AccountBasedMarketingServicesInAmritsarPage';
import DigitalVisibilityAndAuthorityServicesForLaserCuttingCompaniesPage from '@/pages/DigitalVisibilityAndAuthorityServicesForLaserCuttingCompaniesPage';
import B2bLeadGenerationServicesForLubricationSystemManufacturersPage from '@/pages/B2bLeadGenerationServicesForLubricationSystemManufacturersPage';
import AbmServicesForWasteManagementEquipmentCompaniesPage from '@/pages/AbmServicesForWasteManagementEquipmentCompaniesPage';
import DigitalVisibilityAndAuthoritySupportInNagpurPage from '@/pages/DigitalVisibilityAndAuthoritySupportInNagpurPage';
import B2bAppointmentSettingForRecyclingEquipmentCompaniesPage from '@/pages/B2bAppointmentSettingForRecyclingEquipmentCompaniesPage';
import MarketResearchAndAccountMappingServicesInSuratPage from '@/pages/MarketResearchAndAccountMappingServicesInSuratPage';
import B2bAppointmentSettingServicesInMadhyaPradeshPage from '@/pages/B2bAppointmentSettingServicesInMadhyaPradeshPage';
import AbmServicesForHeavyEquipmentManufacturersPage from '@/pages/AbmServicesForHeavyEquipmentManufacturersPage';
import SalesOutsourcingServicesInNagpurPage from '@/pages/SalesOutsourcingServicesInNagpurPage';
import DigitalVisibilityAndAuthoritySupportForToolAndDieManufacturersInPunePage from '@/pages/DigitalVisibilityAndAuthoritySupportForToolAndDieManufacturersInPunePage';
import B2bLeadGenerationServicesForAerosolManufacturersPage from '@/pages/B2bLeadGenerationServicesForAerosolManufacturersPage';
import B2bAppointmentSettingServicesInAndhraPradeshPage from '@/pages/B2bAppointmentSettingServicesInAndhraPradeshPage';
import DigitalVisibilityServicesForBpoCompaniesInPunePage from '@/pages/DigitalVisibilityServicesForBpoCompaniesInPunePage';
import B2bLeadGenerationServicesForOilAndGasCompaniesPage from '@/pages/B2bLeadGenerationServicesForOilAndGasCompaniesPage';
import AbmServicesForTransportationCompaniesPage from '@/pages/AbmServicesForTransportationCompaniesPage';
import SalesOutsourcingServicesInVidarbhaPage from '@/pages/SalesOutsourcingServicesInVidarbhaPage';
import MarketResearchAndAccountMappingServicesForFurnitureManufacturersPage from '@/pages/MarketResearchAndAccountMappingServicesForFurnitureManufacturersPage';
import B2bLeadGenerationServicesForApparelManufacturersPage from '@/pages/B2bLeadGenerationServicesForApparelManufacturersPage';
import DigitalVisibilityAndAuthoritySupportForElectricalUtilitiesInPunePage from '@/pages/DigitalVisibilityAndAuthoritySupportForElectricalUtilitiesInPunePage';
import SalesOutsourcingServicesInTamilNaduPage from '@/pages/SalesOutsourcingServicesInTamilNaduPage';
import B2bAppointmentSettingServicesInGujaratPage from '@/pages/B2bAppointmentSettingServicesInGujaratPage';
import B2bAppointmentSettingServicesForEdtechCompaniesInHyderabadPage from '@/pages/B2bAppointmentSettingServicesForEdtechCompaniesInHyderabadPage';
import SalesOutsourcingServicesForFinanceCompaniesInMumbaiPage from '@/pages/SalesOutsourcingServicesForFinanceCompaniesInMumbaiPage';
import AccountMappingServicesForCybersecurityCompaniesInNoidaPage from '@/pages/AccountMappingServicesForCybersecurityCompaniesInNoidaPage';
import B2bLeadGenerationServicesForBrickManufacturersInPunePage from '@/pages/B2bLeadGenerationServicesForBrickManufacturersInPunePage';
import AccountBasedMarketingServicesForCapitalEquipmentCompaniesInChennaiPage from '@/pages/AccountBasedMarketingServicesForCapitalEquipmentCompaniesInChennaiPage';
import B2bLeadGenerationServicesForSteelCompaniesInHyderabadPage from '@/pages/B2bLeadGenerationServicesForSteelCompaniesInHyderabadPage';
import DigitalVisibilityAndAuthoritySupportFor3plCompaniesInMumbaiPage from '@/pages/DigitalVisibilityAndAuthoritySupportFor3plCompaniesInMumbaiPage';
import AccountBasedMarketingServicesForGeofencingCompaniesInCoimbatorePage from '@/pages/AccountBasedMarketingServicesForGeofencingCompaniesInCoimbatorePage';
import AccountMappingServicesForTransportationCompaniesInVisakhapatnamPage from '@/pages/AccountMappingServicesForTransportationCompaniesInVisakhapatnamPage';
import SalesOutsourcingServicesForWaterTreatmentCompaniesInKolkataPage from '@/pages/SalesOutsourcingServicesForWaterTreatmentCompaniesInKolkataPage';
import AccountMappingServicesForHealthcareCompaniesInSwitzerlandPage from '@/pages/AccountMappingServicesForHealthcareCompaniesInSwitzerlandPage';
import AccountBasedMarketingServicesForLogisticsCompaniesInUaePage from '@/pages/AccountBasedMarketingServicesForLogisticsCompaniesInUaePage';
import B2bLeadGenerationServicesInSaudiArabiaPage from '@/pages/B2bLeadGenerationServicesInSaudiArabiaPage';
import SalesOutsourcingServicesForStaffingCompaniesInCanadaPage from '@/pages/SalesOutsourcingServicesForStaffingCompaniesInCanadaPage';
import B2bAppointmentSettingServicesForTechnologyCompaniesInTheUsaPage from '@/pages/B2bAppointmentSettingServicesForTechnologyCompaniesInTheUsaPage';
import SalesOutsourcingServicesInKarnatakaPage from '@/pages/SalesOutsourcingServicesInKarnatakaPage';
import B2bAppointmentSettingServicesFor3plCompaniesInUaePage from '@/pages/B2bAppointmentSettingServicesFor3plCompaniesInUaePage';
import MarketResearchAndAccountMappingServicesForMedtechCompaniesInEuropePage from '@/pages/MarketResearchAndAccountMappingServicesForMedtechCompaniesInEuropePage';
import AccountMappingServicesInGujaratPage from '@/pages/AccountMappingServicesInGujaratPage';
import B2bLeadGenerationServicesForTelecomCompaniesInCanadaPage from '@/pages/B2bLeadGenerationServicesForTelecomCompaniesInCanadaPage';
import B2bLeadGenerationServicesForAutomotiveCompaniesInGermanyPage from '@/pages/B2bLeadGenerationServicesForAutomotiveCompaniesInGermanyPage';
import B2bAppointmentSettingServicesInTelanganaPage from '@/pages/B2bAppointmentSettingServicesInTelanganaPage';
import AccountMappingServicesInAndhraPradeshPage from '@/pages/AccountMappingServicesInAndhraPradeshPage';
import SalesOutsourcingServicesForTextileCompaniesInPunePage from '@/pages/SalesOutsourcingServicesForTextileCompaniesInPunePage';
import MarketResearchAndAccountMappingServicesForTelecomCompaniesInCanadaPage from '@/pages/MarketResearchAndAccountMappingServicesForTelecomCompaniesInCanadaPage';
import DigitalVisibilityAndAuthoritySupportForPackagingCompaniesInAustraliaPage from '@/pages/DigitalVisibilityAndAuthoritySupportForPackagingCompaniesInAustraliaPage';
import B2bLeadGenerationServicesForTextileCompaniesInTurkeyPage from '@/pages/B2bLeadGenerationServicesForTextileCompaniesInTurkeyPage';
import SalesOutsourcingServicesForIndustrialCompaniesInNewZealandPage from '@/pages/SalesOutsourcingServicesForIndustrialCompaniesInNewZealandPage';
import B2bAppointmentSettingServicesInHaryanaPage from '@/pages/B2bAppointmentSettingServicesInHaryanaPage';
import AccountMappingServicesInKeralaPage from '@/pages/AccountMappingServicesInKeralaPage';
import B2bMarketResearchServicesInHyderabadPage from '@/pages/B2bMarketResearchServicesInHyderabadPage';
import B2bAppointmentSettingServicesInGurugramPage from '@/pages/B2bAppointmentSettingServicesInGurugramPage';
import B2bLeadGenerationServicesInTamilNaduPage from '@/pages/B2bLeadGenerationServicesInTamilNaduPage';
import DigitalVisibilityAndAuthoritySupportInRohtakPage from '@/pages/DigitalVisibilityAndAuthoritySupportInRohtakPage';
import B2bSalesOutsourcingServicesInWestBengalPage from '@/pages/B2bSalesOutsourcingServicesInWestBengalPage';
import B2bAppointmentSettingServicesInGangtokPage from '@/pages/B2bAppointmentSettingServicesInGangtokPage';
import B2bLeadGenerationServicesInAndhraPradeshPage from '@/pages/B2bLeadGenerationServicesInAndhraPradeshPage';
import SalesOutsourcingServicesInKeralaPage from '@/pages/SalesOutsourcingServicesInKeralaPage';
import MarketResearchServicesInMadhyaPradeshPage from '@/pages/MarketResearchServicesInMadhyaPradeshPage';
import B2bDigitalVisibilityServicesInNellorePage from '@/pages/B2bDigitalVisibilityServicesInNellorePage';
import MarketResearchServicesForAgrochemicalIndustriesPage from '@/pages/MarketResearchServicesForAgrochemicalIndustriesPage';
import B2bAppointmentSettingServicesForPolymerIndustriesPage from '@/pages/B2bAppointmentSettingServicesForPolymerIndustriesPage';
import B2bLeadGenerationServicesForAutomobileCompaniesPage from '@/pages/B2bLeadGenerationServicesForAutomobileCompaniesPage';
import SalesOutsourcingServicesInThanePage from '@/pages/SalesOutsourcingServicesInThanePage';
import AccountMappingServicesInNaviMumbaiPage from '@/pages/AccountMappingServicesInNaviMumbaiPage';
import SalesOutsourcingServicesInJalnaPage from '@/pages/SalesOutsourcingServicesInJalnaPage';
import B2bLeadGenerationServicesForMetallurgyCompaniesPage from '@/pages/B2bLeadGenerationServicesForMetallurgyCompaniesPage';
import AccountMappingServicesForRefineryIndustriesPage from '@/pages/AccountMappingServicesForRefineryIndustriesPage';
import B2bAppointmentSettingServicesInCuddalorePage from '@/pages/B2bAppointmentSettingServicesInCuddalorePage';
import DigitalVisibilityAndAuthoritySupportInKharagpurPage from '@/pages/DigitalVisibilityAndAuthoritySupportInKharagpurPage';
import B2bLeadGenerationServicesForIronOreCompaniesPage from '@/pages/B2bLeadGenerationServicesForIronOreCompaniesPage';
import MarketResearchAndAccountMappingServicesForHvacCompaniesPage from '@/pages/MarketResearchAndAccountMappingServicesForHvacCompaniesPage';
import B2bAppointmentSettingServicesInAmritsarPage from '@/pages/B2bAppointmentSettingServicesInAmritsarPage';
import DigitalVisibilityAndAuthoritySupportInSuratPage from '@/pages/DigitalVisibilityAndAuthoritySupportInSuratPage';
import SalesOutsourcingServicesInAndhraPradeshPage from '@/pages/SalesOutsourcingServicesInAndhraPradeshPage';
import B2bLeadGenerationServicesForPetrochemicalCompaniesInSaudiArabiaPage from '@/pages/B2bLeadGenerationServicesForPetrochemicalCompaniesInSaudiArabiaPage';
import B2bAppointmentSettingServicesInRajasthanPage from '@/pages/B2bAppointmentSettingServicesInRajasthanPage';
import MarketResearchAndAccountMappingServicesForChemicalSuppliersPage from '@/pages/MarketResearchAndAccountMappingServicesForChemicalSuppliersPage';
import DigitalVisibilityAndAuthoritySupportInGccPage from '@/pages/DigitalVisibilityAndAuthoritySupportInGccPage';
import SalesOutsourcingServicesInIndorePage from '@/pages/SalesOutsourcingServicesInIndorePage';
import SalesOutsourcingServicesInRohtakPage from '@/pages/SalesOutsourcingServicesInRohtakPage';
import B2bAppointmentSettingServicesInKeralaPage from '@/pages/B2bAppointmentSettingServicesInKeralaPage';
import MarketResearchAndAccountMappingServicesForElectricalEquipmentManufacturersPage from '@/pages/MarketResearchAndAccountMappingServicesForElectricalEquipmentManufacturersPage';
import DigitalVisibilityAndAuthoritySupportInSingaporePage from '@/pages/DigitalVisibilityAndAuthoritySupportInSingaporePage';
import B2bLeadGenerationServicesForBallManufacturersInUsaPage from '@/pages/B2bLeadGenerationServicesForBallManufacturersInUsaPage';
import B2bLeadGenerationServicesForItCompaniesInCanadaPage from '@/pages/B2bLeadGenerationServicesForItCompaniesInCanadaPage';
import SalesOutsourcingServicesInKochiPage from '@/pages/SalesOutsourcingServicesInKochiPage';
import B2bAppointmentSettingServicesInTamilNaduPage from '@/pages/B2bAppointmentSettingServicesInTamilNaduPage';
import DigitalVisibilityAndAuthoritySupportInBahrainPage from '@/pages/DigitalVisibilityAndAuthoritySupportInBahrainPage';
import MarketResearchAndAccountMappingServicesForSemiconductorCompaniesPage from '@/pages/MarketResearchAndAccountMappingServicesForSemiconductorCompaniesPage';
import SalesOutsourcingServicesInPatnaPage from '@/pages/SalesOutsourcingServicesInPatnaPage';
import B2bAppointmentSettingServicesInKarnatakaPage from '@/pages/B2bAppointmentSettingServicesInKarnatakaPage';
import MarketResearchAndAccountMappingServicesForHydraulicCompaniesPage from '@/pages/MarketResearchAndAccountMappingServicesForHydraulicCompaniesPage';
import B2bLeadGenerationServicesForStaffingCompaniesInUsaPage from '@/pages/B2bLeadGenerationServicesForStaffingCompaniesInUsaPage';
import DigitalVisibilityAndAuthoritySupportInIndonesiaPage from '@/pages/DigitalVisibilityAndAuthoritySupportInIndonesiaPage';
import IndustrialSalesOutsourcingServicesInChhattisgarhPage from '@/pages/IndustrialSalesOutsourcingServicesInChhattisgarhPage';
import B2bAppointmentSettingServicesInRaipurPage from '@/pages/B2bAppointmentSettingServicesInRaipurPage';
import B2bLeadGenerationServicesForIndustrialCompaniesInGermanyPage from '@/pages/B2bLeadGenerationServicesForIndustrialCompaniesInGermanyPage';
import MarketResearchAndAccountMappingServicesForPackagingCompaniesPage from '@/pages/MarketResearchAndAccountMappingServicesForPackagingCompaniesPage';
import DigitalVisibilityAndAuthoritySupportInSharjahPage from '@/pages/DigitalVisibilityAndAuthoritySupportInSharjahPage';
import B2bAppointmentSettingServicesInUdaipurPage from '@/pages/B2bAppointmentSettingServicesInUdaipurPage';
import B2bLeadGenerationServicesForManufacturingCompaniesInAustraliaPage from '@/pages/B2bLeadGenerationServicesForManufacturingCompaniesInAustraliaPage';
import MarketResearchAndAccountMappingServicesForIronOreCompaniesPage from '@/pages/MarketResearchAndAccountMappingServicesForIronOreCompaniesPage';
import DigitalVisibilityAndAuthoritySupportInTurkeyPage from '@/pages/DigitalVisibilityAndAuthoritySupportInTurkeyPage';
import SalesOutsourcingServicesInRajasthanPage from '@/pages/SalesOutsourcingServicesInRajasthanPage';
import DigitalVisibilityAndAuthoritySupportInSwitzerlandPage from '@/pages/DigitalVisibilityAndAuthoritySupportInSwitzerlandPage';
import B2bAppointmentSettingServicesInVasaiVirarPage from '@/pages/B2bAppointmentSettingServicesInVasaiVirarPage';
import SalesOutsourcingServicesInAssamPage from '@/pages/SalesOutsourcingServicesInAssamPage';
import MarketResearchAndAccountMappingServicesForThermalPlasticsCompaniesPage from '@/pages/MarketResearchAndAccountMappingServicesForThermalPlasticsCompaniesPage';
import SalesOutsourcingServicesInJharkhandPage from '@/pages/SalesOutsourcingServicesInJharkhandPage';
import B2bLeadGenerationServicesForTestingAndCertificationCompaniesInUsaPage from '@/pages/B2bLeadGenerationServicesForTestingAndCertificationCompaniesInUsaPage';
import MarketResearchAndAccountMappingServicesForRealEstateCompaniesPage from '@/pages/MarketResearchAndAccountMappingServicesForRealEstateCompaniesPage';
import DigitalVisibilityAndAuthoritySupportInSwedenPage from '@/pages/DigitalVisibilityAndAuthoritySupportInSwedenPage';
import B2bAppointmentSettingServicesInRanchiPage from '@/pages/B2bAppointmentSettingServicesInRanchiPage';
import SalesOutsourcingServicesInUttarPradeshPage from '@/pages/SalesOutsourcingServicesInUttarPradeshPage';
import DigitalVisibilityAndAuthoritySupportForIndustrialBusinessesInAsiaPacificPage from '@/pages/DigitalVisibilityAndAuthoritySupportForIndustrialBusinessesInAsiaPacificPage';
import B2bAppointmentSettingServicesInNellorePage from '@/pages/B2bAppointmentSettingServicesInNellorePage';
import MarketResearchAndAccountMappingServicesForAgrochemicalCompaniesPage from '@/pages/MarketResearchAndAccountMappingServicesForAgrochemicalCompaniesPage';
import B2bLeadGenerationServicesForGreenChemicalCompaniesInGermanyPage from '@/pages/B2bLeadGenerationServicesForGreenChemicalCompaniesInGermanyPage';
import MarketResearchAndAccountMappingServicesForConstructionCompaniesPage from '@/pages/MarketResearchAndAccountMappingServicesForConstructionCompaniesPage';
import DigitalVisibilityAndAuthoritySupportForB2bCompaniesInTheMiddleEastPage from '@/pages/DigitalVisibilityAndAuthoritySupportForB2bCompaniesInTheMiddleEastPage';
import B2bLeadGenerationServicesForRawMaterialsCompaniesInItalyPage from '@/pages/B2bLeadGenerationServicesForRawMaterialsCompaniesInItalyPage';
import B2bAppointmentSettingServicesInMizoramPage from '@/pages/B2bAppointmentSettingServicesInMizoramPage';
import SalesOutsourcingServicesInArunachalPradeshPage from '@/pages/SalesOutsourcingServicesInArunachalPradeshPage';
import DigitalVisibilityAndAuthoritySupportInBelgiumPage from '@/pages/DigitalVisibilityAndAuthoritySupportInBelgiumPage';
import SalesOutsourcingServicesInGhaziabadPage from '@/pages/SalesOutsourcingServicesInGhaziabadPage';
import B2bAppointmentSettingServicesInSikkimPage from '@/pages/B2bAppointmentSettingServicesInSikkimPage';
import MarketResearchAndAccountMappingServicesForTruckingCompaniesPage from '@/pages/MarketResearchAndAccountMappingServicesForTruckingCompaniesPage';
import B2bLeadGenerationServicesInGuwahatiPage from '@/pages/B2bLeadGenerationServicesInGuwahatiPage';
import DigitalVisibilityAndAuthoritySupportInJordanPage from '@/pages/DigitalVisibilityAndAuthoritySupportInJordanPage';
import AccountBasedMarketingServicesInSikkimPage from '@/pages/AccountBasedMarketingServicesInSikkimPage';
import SalesOutsourcingServicesInBaleshwarPage from '@/pages/SalesOutsourcingServicesInBaleshwarPage';
import B2bLeadGenerationServicesForTruckingCompaniesPage from '@/pages/B2bLeadGenerationServicesForTruckingCompaniesPage';
import MarketResearchAndAccountMappingServicesInGuwahatiPage from '@/pages/MarketResearchAndAccountMappingServicesInGuwahatiPage';
import HowGlassManufacturersCanGetMoreEnquiriesPage from '@/pages/HowGlassManufacturersCanGetMoreEnquiriesPage';
import HowPipeManufacturesGetsMoreLeadsPage from '@/pages/HowPipeManufacturesGetsMoreLeadsPage';
import HowB2bItCompaniesCanGetMoreAppointmentsPage from '@/pages/HowB2bItCompaniesCanGetMoreAppointmentsPage';
import DigitalVisibilityAuthoritySupportInKuwaitPage from '@/pages/DigitalVisibilityAuthoritySupportInKuwaitPage';
import AccountBasedMarketingServicesInTripuraPage from '@/pages/AccountBasedMarketingServicesInTripuraPage';
import MarketResearchAccountMappingServicesInMizoramPage from '@/pages/MarketResearchAccountMappingServicesInMizoramPage';
import SalesOutsourcingServicesInBhubaneswarPage from '@/pages/SalesOutsourcingServicesInBhubaneswarPage';
import DigitalVisibilityAuthoritySupportInMalaysiaPage from '@/pages/DigitalVisibilityAuthoritySupportInMalaysiaPage';
import B2bLeadGenerationServicesForSourcingCompaniesPage from '@/pages/B2bLeadGenerationServicesForSourcingCompaniesPage';
import DigitalVisibilityAuthoritySupportInDenmarkPage from '@/pages/DigitalVisibilityAuthoritySupportInDenmarkPage';
import SalesOutsourcingServicesInAsansolPage from '@/pages/SalesOutsourcingServicesInAsansolPage';
import B2bLeadGenerationServicesForRenovationCompaniesPage from '@/pages/B2bLeadGenerationServicesForRenovationCompaniesPage';
import AccountBasedMarketingServicesInMizoramPage from '@/pages/AccountBasedMarketingServicesInMizoramPage';
import MarketResearchAccountMappingServicesInGoaPage from '@/pages/MarketResearchAccountMappingServicesInGoaPage';
import HowTinplateManufacturingCanGenerateMoreQualityLeadsAndEnquiriesPage from '@/pages/HowTinplateManufacturingCanGenerateMoreQualityLeadsAndEnquiriesPage';
import HowToolSteelManufacturersCanGenerateDomesticAndInternationalB2bAppointmentsPage from '@/pages/HowToolSteelManufacturersCanGenerateDomesticAndInternationalB2bAppointmentsPage';
import WhyPvcManufacturersNeedSalesOutsourcingServicesPage from '@/pages/WhyPvcManufacturersNeedSalesOutsourcingServicesPage';
import B2bDigitalMarketingForEngineeringPlasticsIndustryPage from '@/pages/B2bDigitalMarketingForEngineeringPlasticsIndustryPage';
import HowRotationalMouldingCanGetDomesticAndInternationalB2bAppointmentsPage from '@/pages/HowRotationalMouldingCanGetDomesticAndInternationalB2bAppointmentsPage';
import WhyPlasticPipesAndFittingsNeedSalesOutsourcingServicesPage from '@/pages/WhyPlasticPipesAndFittingsNeedSalesOutsourcingServicesPage';
import B2bDigitalMarketingForRailAndSpecialSteelProductsPage from '@/pages/B2bDigitalMarketingForRailAndSpecialSteelProductsPage';
import HowCanPlasticExtrusionCanGenerateMoreQualityLeadsPage from '@/pages/HowCanPlasticExtrusionCanGenerateMoreQualityLeadsPage';
import MarketResearchAccountMappingServicesForStructuralSteelSectionsPage from '@/pages/MarketResearchAccountMappingServicesForStructuralSteelSectionsPage';
import B2bDigitalMarketingForBrassAndBronzeManufacturingPage from '@/pages/B2bDigitalMarketingForBrassAndBronzeManufacturingPage';
import WhyMagnesiumProductsNeedSalesOutsourcingServicesPage from '@/pages/WhyMagnesiumProductsNeedSalesOutsourcingServicesPage';
import HowZincProductionAndDieCastingCanGetMoreLeadsPage from '@/pages/HowZincProductionAndDieCastingCanGetMoreLeadsPage';
import HowNickelAndSpecialtyAlloysCanGetDomesticAndInternationalB2bAppointmentsPage from '@/pages/HowNickelAndSpecialtyAlloysCanGetDomesticAndInternationalB2bAppointmentsPage';
import MarketResearchAccountMappingServicesForToolSteelManufacturingPage from '@/pages/MarketResearchAccountMappingServicesForToolSteelManufacturingPage';
import B2bDigitalMarketingForIndustrialOvensAndFurnacesPage from '@/pages/B2bDigitalMarketingForIndustrialOvensAndFurnacesPage';
import MarketResearchAccountMappingServicesForBlowersAndIndustrialFansPage from '@/pages/MarketResearchAccountMappingServicesForBlowersAndIndustrialFansPage';
import HowToImproveSalesForVacuumPumpsAndSystemsPage from '@/pages/HowToImproveSalesForVacuumPumpsAndSystemsPage';
import WhyIndustrialCleaningMachineryNeedLeadGenerationServicesPage from '@/pages/WhyIndustrialCleaningMachineryNeedLeadGenerationServicesPage';
import HowToGetBestAppointmentsForPowerGenerationEquipmentPage from '@/pages/HowToGetBestAppointmentsForPowerGenerationEquipmentPage';
import WhyCranesAndHoistsNeedLeadGenerationServicesPage from '@/pages/WhyCranesAndHoistsNeedLeadGenerationServicesPage';
import B2bDigitalMarketingForMaterialHandlingMachineryPage from '@/pages/B2bDigitalMarketingForMaterialHandlingMachineryPage';
import HowToGetBestAppointmentsForRefrigerationAndCoolingMachineryPage from '@/pages/HowToGetBestAppointmentsForRefrigerationAndCoolingMachineryPage';
import HowToImproveSalesForSurfaceTreatmentMachineryPage from '@/pages/HowToImproveSalesForSurfaceTreatmentMachineryPage';
import MarketResearchAccountMappingServicesForAgriculturalMachineryPage from '@/pages/MarketResearchAccountMappingServicesForAgriculturalMachineryPage';
import PowerfulStrategiesToBoostYourConstructionSalesPage from '@/pages/PowerfulStrategiesToBoostYourConstructionSalesPage';
import HowCanGearManufacturingCompaniesGetMoreB2bAppointmentsPage from '@/pages/HowCanGearManufacturingCompaniesGetMoreB2bAppointmentsPage';
import WhyDoGrindingAndHoningCompaniesNeedB2bDigitalMarketingsPage from '@/pages/WhyDoGrindingAndHoningCompaniesNeedB2bDigitalMarketingsPage';
import HowCanMarketResearchGenerateMoreB2bOpportunitiesForPowderCoatingCompaniesPage from '@/pages/HowCanMarketResearchGenerateMoreB2bOpportunitiesForPowderCoatingCompaniesPage';
import WhatAreTheBenefitsOfB2bLeadGenerationForHydraulicPressCompaniesPage from '@/pages/WhatAreTheBenefitsOfB2bLeadGenerationForHydraulicPressCompaniesPage';
import HowCanWeImproveLeadsForSeamlessSteelPipesPage from '@/pages/HowCanWeImproveLeadsForSeamlessSteelPipesPage';
import LookingForMoreB2bAppointmentsForYourMetalSpinningIndustriesPage from '@/pages/LookingForMoreB2bAppointmentsForYourMetalSpinningIndustriesPage';
import B2bDigitalMarketingForPlasticMasterbatchesPage from '@/pages/B2bDigitalMarketingForPlasticMasterbatchesPage';
import PowerfulStrategiesToBoostYourColdForgingSalesAcrossWorldPage from '@/pages/PowerfulStrategiesToBoostYourColdForgingSalesAcrossWorldPage';
import HowCanMarketResearchGenerateMoreB2bOpportunitiesForSteelBarsAndRodsCompaniesPage from '@/pages/HowCanMarketResearchGenerateMoreB2bOpportunitiesForSteelBarsAndRodsCompaniesPage';
import HowCanWeImproveLeadsForPowerGenerationEquipmentPage from '@/pages/HowCanWeImproveLeadsForPowerGenerationEquipmentPage';
import HowCanMarketResearchGenerateMoreB2bOpportunitiesForCranesAndHoistsPage from '@/pages/HowCanMarketResearchGenerateMoreB2bOpportunitiesForCranesAndHoistsPage';
import B2bDigitalMarketingForSpecialPurposeMachinesSpmPage from '@/pages/B2bDigitalMarketingForSpecialPurposeMachinesSpmPage';
import LookingForMoreB2bAppointmentsForYourAgriculturalMachineryIndustriesPage from '@/pages/LookingForMoreB2bAppointmentsForYourAgriculturalMachineryIndustriesPage';
import PowerfulStrategiesToBoostYourIndustrialOvensAndFurnacesSalesAcrossWorldPage from '@/pages/PowerfulStrategiesToBoostYourIndustrialOvensAndFurnacesSalesAcrossWorldPage';
import B2bDigitalMarketingForEdmAndWireCutMachinesPage from '@/pages/B2bDigitalMarketingForEdmAndWireCutMachinesPage';
import HowCanMarketResearchGenerateMoreB2bOpportunitiesForWaterjetCuttingMachinesPage from '@/pages/HowCanMarketResearchGenerateMoreB2bOpportunitiesForWaterjetCuttingMachinesPage';
import LeadGenerationStrategiesForSurfaceTreatmentMachineryPage from '@/pages/LeadGenerationStrategiesForSurfaceTreatmentMachineryPage';
import HowWoodworkingMachineryCanGetDomesticAndInternationalB2bAppointmentsPage from '@/pages/HowWoodworkingMachineryCanGetDomesticAndInternationalB2bAppointmentsPage';
import PowerfulStrategiesToBoostYourConstructionMachinerySalesAcrossWorldPage from '@/pages/PowerfulStrategiesToBoostYourConstructionMachinerySalesAcrossWorldPage';
import HowCanMarketResearchGenerateMoreB2bOpportunitiesForPrintingAndConvertingMachineryPage from '@/pages/HowCanMarketResearchGenerateMoreB2bOpportunitiesForPrintingAndConvertingMachineryPage';
import LeadGenerationStrategiesForCompressorsAndCompressedAirEquipmentPage from '@/pages/LeadGenerationStrategiesForCompressorsAndCompressedAirEquipmentPage';
import PowerfulStrategiesToBoostYourRubberProcessingMachinerySalesAcrossWorldPage from '@/pages/PowerfulStrategiesToBoostYourRubberProcessingMachinerySalesAcrossWorldPage';
import HowMiningAndQuarryingMachineryCanGetDomesticAndInternationalB2bAppointmentsPage from '@/pages/HowMiningAndQuarryingMachineryCanGetDomesticAndInternationalB2bAppointmentsPage';
import B2bDigitalMarketingForBoilersAndSteamGenerationEquipmentPage from '@/pages/B2bDigitalMarketingForBoilersAndSteamGenerationEquipmentPage';

const queryClient = new QueryClient();

function PageTransition({ children, locationKey }: { children: ReactNode; locationKey: string }) {
  return (
    <motion.div
      key={locationKey}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col flex-1"
    >
      {children}
    </motion.div>
  );
}

function Router() {
  const [location] = useLocation();

  return (
    <Layout>
      <ScrollToTop />
      <RoutedErrorBoundary>
        <AnimatePresence mode="wait">
          <Switch location={location} key={location}>
            <Route path="/">
              <PageTransition locationKey="home"><Home /></PageTransition>
            </Route>
            <Route path="/about/our-team">
              <PageTransition locationKey="about-team"><AboutSubPage /></PageTransition>
            </Route>
            <Route path="/about">
              <PageTransition locationKey="about"><About /></PageTransition>
            </Route>
            <Route path="/services/:slug">
              <PageTransition locationKey={`service-${location}`}><ServiceDetailPage /></PageTransition>
            </Route>
            <Route path="/services">
              <PageTransition locationKey="services"><Services /></PageTransition>
            </Route>
            <Route path="/industries/:slug">
              <PageTransition locationKey={`industry-${location}`}><IndustryDetailPage /></PageTransition>
            </Route>
            <Route path="/industries">
              <PageTransition locationKey="industries"><IndustriesListPage /></PageTransition>
            </Route>
            <Route path="/regions/:slug">
              <PageTransition locationKey={`region-${location}`}><RegionDetailPage /></PageTransition>
            </Route>
            <Route path="/resources/:slug">
              <PageTransition locationKey={`resource-${location}`}><ResourcesPage /></PageTransition>
            </Route>
            <Route path="/work">
              <PageTransition locationKey="work"><Work /></PageTransition>
            </Route>
            {/* Blog listing */}
            <Route path="/insights">
              <PageTransition locationKey="insights"><Insights /></PageTransition>
            </Route>
            {/* Single post — must come BEFORE the /insights catch-all */}
            <Route path="/insights/:slug">
              <PageTransition locationKey={`post-${location}`}><InsightsPostPage /></PageTransition>
            </Route>
            <Route path="/contact">
              <PageTransition locationKey="contact"><Contact /></PageTransition>
            </Route>
            <Route path="/terms">
              <PageTransition locationKey="terms"><TermsPage /></PageTransition>
            </Route>
            <Route path="/privacy">
              <PageTransition locationKey="privacy"><PrivacyPage /></PageTransition>
            </Route>
            <Route path="/thank-you">
              <PageTransition locationKey="thank-you"><ThankYouPage /></PageTransition>
            </Route>
            {/* PSEO pages — auto-discovered by scripts/pseo-sitemap.mjs for
                /pseo-sitemap.xml. A page is "published" the moment its
                route is added here; keep each one a single self-closing
                Route element with a path and a component prop, no
                PageTransition wrapper — that's the exact shape the sitemap
                generator scans for, down to the closing comment marker
                below. No other file needs editing to publish a new one. */}
            <Route path="/pipeline-generation-for-engineering-firms" component={PipelineGenerationForEngineeringFirmsPage} />
            <Route path="/b2b-sales-outsourcing-india" component={B2bSalesOutsourcingIndiaPage} />
            <Route path="/b2b-lead-generation-for-industrial-companies-in-india" component={B2bLeadGenerationForIndustrialCompaniesInIndiaPage} />
            <Route path="/b2b-lead-generation-for-industrial-companies-india" component={B2bLeadGenerationForIndustrialCompaniesIndiaPage} />
            <Route path="/b2b-sales-strategy-for-manufacturing-companies" component={B2bSalesStrategyForManufacturingCompaniesPage} />
            <Route path="/industrial-b2b-pipeline-building" component={IndustrialB2bPipelineBuildingPage} />
            <Route path="/lead-generation-for-machining-companies" component={LeadGenerationForMachiningCompaniesPage} />
            <Route path="/industrial-b2b-sales-strategy" component={IndustrialB2bSalesStrategyPage} />
            <Route path="/b2b-appointment-setting-services-for-engineering-products" component={B2bAppointmentSettingServicesForEngineeringProductsPage} />
            <Route path="/sales-pipeline-development-services-for-chemical-processing-equipment-companies" component={SalesPipelineDevelopmentServicesForChemicalProcessingEquipmentCompaniesPage} />
            <Route path="/account-based-marketing-services-for-chemical-processing-equipment-companies" component={AccountBasedMarketingServicesForChemicalProcessingEquipmentCompaniesPage} />
            <Route path="/account-based-marketing-services-in-rajkot" component={AccountBasedMarketingServicesInRajkotPage} />
            <Route path="/industrial-marketing-and-visibility-services-for-automotive-components-companies" component={IndustrialMarketingAndVisibilityServicesForAutomotiveComponentsCompaniesPage} />
            <Route path="/account-based-marketing-services-for-industrial-businesses-in-west-india" component={AccountBasedMarketingServicesForIndustrialBusinessesInWestIndiaPage} />
            <Route path="/b2b-lead-generation-for-industrial-companies" component={B2bLeadGenerationForIndustrialCompaniesPage} />
            <Route path="/b2b-lead-generation-for-industrial-businesses-in-india" component={B2bLeadGenerationForIndustrialBusinessesInIndiaPage} />
            <Route path="/b2b-lead-generation-services-for-forging-companies" component={B2bLeadGenerationServicesForForgingCompaniesPage} />
            <Route path="/what-is-the-rule-of-7-in-b2b-sales" component={WhatIsTheRuleOf7InB2bSalesPage} />
            <Route path="/b2b-appointment-setting-for-industrial-companies" component={B2bAppointmentSettingForIndustrialCompaniesPage} />
            <Route path="/sales-outsourcing-services-for-recruitment-companies-in-bengaluru" component={SalesOutsourcingServicesForRecruitmentCompaniesInBengaluruPage} />
            <Route path="/b2b-lead-generation-services-for-logistics-companies-in-west-india" component={B2bLeadGenerationServicesForLogisticsCompaniesInWestIndiaPage} />
            <Route path="/b2b-appointment-setting-services-for-cybersecurity-companies-in-hyderabad" component={B2bAppointmentSettingServicesForCybersecurityCompaniesInHyderabadPage} />
            <Route path="/digital-visibility-and-authority-services-for-cleantech-companies-in-north-india" component={DigitalVisibilityAndAuthorityServicesForCleantechCompaniesInNorthIndiaPage} />
            <Route path="/account-based-marketing-services-for-professional-services-firms-in-south-india" component={AccountBasedMarketingServicesForProfessionalServicesFirmsInSouthIndiaPage} />
            <Route path="/market-research-and-account-mapping-services-for-staffing-companies-in-north-india" component={MarketResearchAndAccountMappingServicesForStaffingCompaniesInNorthIndiaPage} />
            <Route path="/b2b-lead-generation-services-for-healthtech-companies-in-pune" component={B2bLeadGenerationServicesForHealthtechCompaniesInPunePage} />
            <Route path="/digital-visibility-and-authority-services-for-software-development-companies-in-noida" component={DigitalVisibilityAndAuthorityServicesForSoftwareDevelopmentCompaniesInNoidaPage} />
            <Route path="/sales-outsourcing-services-for-warehousing-companies-in-navi-mumbai" component={SalesOutsourcingServicesForWarehousingCompaniesInNaviMumbaiPage} />
            <Route path="/b2b-appointment-setting-services-for-managed-service-providers-in-chennai" component={B2bAppointmentSettingServicesForManagedServiceProvidersInChennaiPage} />
            <Route path="/account-based-marketing-services-for-telecom-companies-in-kolkata" component={AccountBasedMarketingServicesForTelecomCompaniesInKolkataPage} />
            <Route path="/market-research-and-account-mapping-services-for-professional-services-firms-in-hyderabad" component={MarketResearchAndAccountMappingServicesForProfessionalServicesFirmsInHyderabadPage} />
            <Route path="/sales-outsourcing-services-for-cleantech-companies-in-gujarat" component={SalesOutsourcingServicesForCleantechCompaniesInGujaratPage} />
            <Route path="/account-based-marketing-services-for-software-development-companies-in-telangana" component={AccountBasedMarketingServicesForSoftwareDevelopmentCompaniesInTelanganaPage} />
            <Route path="/b2b-lead-generation-services-for-cybersecurity-companies-in-karnataka" component={B2bLeadGenerationServicesForCybersecurityCompaniesInKarnatakaPage} />
            <Route path="/b2b-appointment-setting-services-for-medtech-companies-in-maharashtra" component={B2bAppointmentSettingServicesForMedtechCompaniesInMaharashtraPage} />
            <Route path="/market-research-and-account-mapping-services-for-aluminum-casting-companies-in-hyderabad" component={MarketResearchAndAccountMappingServicesForAluminumCastingCompaniesInHyderabadPage} />
            <Route path="/digital-visibility-and-authority-services-for-metal-stamping-companies-in-mysuru" component={DigitalVisibilityAndAuthorityServicesForMetalStampingCompaniesInMysuruPage} />
            <Route path="/b2b-appointment-setting-services-for-ev-component-manufacturers-in-pune" component={B2bAppointmentSettingServicesForEvComponentManufacturersInPunePage} />
            <Route path="/b2b-lead-generation-services-for-precision-machining-companies-in-aurangabad" component={B2bLeadGenerationServicesForPrecisionMachiningCompaniesInAurangabadPage} />
            <Route path="/sales-outsourcing-services-for-packaging-industry-companies-in-chennai" component={SalesOutsourcingServicesForPackagingIndustryCompaniesInChennaiPage} />
            <Route path="/b2b-lead-generation-services-for-battery-manufacturers-in-gujarat" component={B2bLeadGenerationServicesForBatteryManufacturersInGujaratPage} />
            <Route path="/b2b-lead-generation-services-in-vijayawada" component={B2bLeadGenerationServicesInVijayawadaPage} />
            <Route path="/sales-outsourcing-services-for-machine-builders" component={SalesOutsourcingServicesForMachineBuildersPage} />
            <Route path="/b2b-appointment-setting-services-in-howrah" component={B2bAppointmentSettingServicesInHowrahPage} />
            <Route path="/account-based-marketing-services-in-amritsar" component={AccountBasedMarketingServicesInAmritsarPage} />
            <Route path="/digital-visibility-and-authority-services-for-laser-cutting-companies" component={DigitalVisibilityAndAuthorityServicesForLaserCuttingCompaniesPage} />
            <Route path="/b2b-lead-generation-services-for-lubrication-system-manufacturers" component={B2bLeadGenerationServicesForLubricationSystemManufacturersPage} />
            <Route path="/abm-services-for-waste-management-equipment-companies" component={AbmServicesForWasteManagementEquipmentCompaniesPage} />
            <Route path="/digital-visibility-and-authority-support-in-nagpur" component={DigitalVisibilityAndAuthoritySupportInNagpurPage} />
            <Route path="/b2b-appointment-setting-for-recycling-equipment-companies" component={B2bAppointmentSettingForRecyclingEquipmentCompaniesPage} />
            <Route path="/market-research-and-account-mapping-services-in-surat" component={MarketResearchAndAccountMappingServicesInSuratPage} />
            <Route path="/b2b-appointment-setting-services-in-madhya-pradesh" component={B2bAppointmentSettingServicesInMadhyaPradeshPage} />
            <Route path="/abm-services-for-heavy-equipment-manufacturers" component={AbmServicesForHeavyEquipmentManufacturersPage} />
            <Route path="/sales-outsourcing-services-in-nagpur" component={SalesOutsourcingServicesInNagpurPage} />
            <Route path="/digital-visibility-and-authority-support-for-tool-and-die-manufacturers-in-pune" component={DigitalVisibilityAndAuthoritySupportForToolAndDieManufacturersInPunePage} />
            <Route path="/b2b-lead-generation-services-for-aerosol-manufacturers" component={B2bLeadGenerationServicesForAerosolManufacturersPage} />
            <Route path="/b2b-appointment-setting-services-in-andhra-pradesh" component={B2bAppointmentSettingServicesInAndhraPradeshPage} />
            <Route path="/digital-visibility-services-for-bpo-companies-in-pune" component={DigitalVisibilityServicesForBpoCompaniesInPunePage} />
            <Route path="/b2b-lead-generation-services-for-oil-and-gas-companies" component={B2bLeadGenerationServicesForOilAndGasCompaniesPage} />
            <Route path="/abm-services-for-transportation-companies" component={AbmServicesForTransportationCompaniesPage} />
            <Route path="/sales-outsourcing-services-in-vidarbha" component={SalesOutsourcingServicesInVidarbhaPage} />
            <Route path="/market-research-and-account-mapping-services-for-furniture-manufacturers" component={MarketResearchAndAccountMappingServicesForFurnitureManufacturersPage} />
            <Route path="/b2b-lead-generation-services-for-apparel-manufacturers" component={B2bLeadGenerationServicesForApparelManufacturersPage} />
            <Route path="/digital-visibility-and-authority-support-for-electrical-utilities-in-pune" component={DigitalVisibilityAndAuthoritySupportForElectricalUtilitiesInPunePage} />
            <Route path="/sales-outsourcing-services-in-tamil-nadu" component={SalesOutsourcingServicesInTamilNaduPage} />
            <Route path="/b2b-appointment-setting-services-in-gujarat" component={B2bAppointmentSettingServicesInGujaratPage} />
            <Route path="/b2b-appointment-setting-services-for-edtech-companies-in-hyderabad" component={B2bAppointmentSettingServicesForEdtechCompaniesInHyderabadPage} />
            <Route path="/sales-outsourcing-services-for-finance-companies-in-mumbai" component={SalesOutsourcingServicesForFinanceCompaniesInMumbaiPage} />
            <Route path="/account-mapping-services-for-cybersecurity-companies-in-noida" component={AccountMappingServicesForCybersecurityCompaniesInNoidaPage} />
            <Route path="/b2b-lead-generation-services-for-brick-manufacturers-in-pune" component={B2bLeadGenerationServicesForBrickManufacturersInPunePage} />
            <Route path="/account-based-marketing-services-for-capital-equipment-companies-in-chennai" component={AccountBasedMarketingServicesForCapitalEquipmentCompaniesInChennaiPage} />
            <Route path="/b2b-lead-generation-services-for-steel-companies-in-hyderabad" component={B2bLeadGenerationServicesForSteelCompaniesInHyderabadPage} />
            <Route path="/digital-visibility-and-authority-support-for-3pl-companies-in-mumbai" component={DigitalVisibilityAndAuthoritySupportFor3plCompaniesInMumbaiPage} />
            <Route path="/account-based-marketing-services-for-geofencing-companies-in-coimbatore" component={AccountBasedMarketingServicesForGeofencingCompaniesInCoimbatorePage} />
            <Route path="/account-mapping-services-for-transportation-companies-in-visakhapatnam" component={AccountMappingServicesForTransportationCompaniesInVisakhapatnamPage} />
            <Route path="/sales-outsourcing-services-for-water-treatment-companies-in-kolkata" component={SalesOutsourcingServicesForWaterTreatmentCompaniesInKolkataPage} />
            <Route path="/account-mapping-services-for-healthcare-companies-in-switzerland" component={AccountMappingServicesForHealthcareCompaniesInSwitzerlandPage} />
            <Route path="/account-based-marketing-services-for-logistics-companies-in-uae" component={AccountBasedMarketingServicesForLogisticsCompaniesInUaePage} />
            <Route path="/b2b-lead-generation-services-in-saudi-arabia" component={B2bLeadGenerationServicesInSaudiArabiaPage} />
            <Route path="/sales-outsourcing-services-for-staffing-companies-in-canada" component={SalesOutsourcingServicesForStaffingCompaniesInCanadaPage} />
            <Route path="/b2b-appointment-setting-services-for-technology-companies-in-the-usa" component={B2bAppointmentSettingServicesForTechnologyCompaniesInTheUsaPage} />
            <Route path="/sales-outsourcing-services-in-karnataka" component={SalesOutsourcingServicesInKarnatakaPage} />
            <Route path="/b2b-appointment-setting-services-for-3pl-companies-in-uae" component={B2bAppointmentSettingServicesFor3plCompaniesInUaePage} />
            <Route path="/market-research-and-account-mapping-services-for-medtech-companies-in-europe" component={MarketResearchAndAccountMappingServicesForMedtechCompaniesInEuropePage} />
            <Route path="/account-mapping-services-in-gujarat" component={AccountMappingServicesInGujaratPage} />
            <Route path="/b2b-lead-generation-services-for-telecom-companies-in-canada" component={B2bLeadGenerationServicesForTelecomCompaniesInCanadaPage} />
            <Route path="/b2b-lead-generation-services-for-automotive-companies-in-germany" component={B2bLeadGenerationServicesForAutomotiveCompaniesInGermanyPage} />
            <Route path="/b2b-appointment-setting-services-in-telangana" component={B2bAppointmentSettingServicesInTelanganaPage} />
            <Route path="/account-mapping-services-in-andhra-pradesh" component={AccountMappingServicesInAndhraPradeshPage} />
            <Route path="/sales-outsourcing-services-for-textile-companies-in-pune" component={SalesOutsourcingServicesForTextileCompaniesInPunePage} />
            <Route path="/market-research-and-account-mapping-services-for-telecom-companies-in-canada" component={MarketResearchAndAccountMappingServicesForTelecomCompaniesInCanadaPage} />
            <Route path="/digital-visibility-and-authority-support-for-packaging-companies-in-australia" component={DigitalVisibilityAndAuthoritySupportForPackagingCompaniesInAustraliaPage} />
            <Route path="/b2b-lead-generation-services-for-textile-companies-in-turkey" component={B2bLeadGenerationServicesForTextileCompaniesInTurkeyPage} />
            <Route path="/sales-outsourcing-services-for-industrial-companies-in-new-zealand" component={SalesOutsourcingServicesForIndustrialCompaniesInNewZealandPage} />
            <Route path="/b2b-appointment-setting-services-in-haryana" component={B2bAppointmentSettingServicesInHaryanaPage} />
            <Route path="/account-mapping-services-in-kerala" component={AccountMappingServicesInKeralaPage} />
            <Route path="/b2b-market-research-services-in-hyderabad" component={B2bMarketResearchServicesInHyderabadPage} />
            <Route path="/b2b-appointment-setting-services-in-gurugram" component={B2bAppointmentSettingServicesInGurugramPage} />
            <Route path="/b2b-lead-generation-services-in-tamil-nadu" component={B2bLeadGenerationServicesInTamilNaduPage} />
            <Route path="/digital-visibility-and-authority-support-in-rohtak" component={DigitalVisibilityAndAuthoritySupportInRohtakPage} />
            <Route path="/b2b-sales-outsourcing-services-in-west-bengal" component={B2bSalesOutsourcingServicesInWestBengalPage} />
            <Route path="/b2b-appointment-setting-services-in-gangtok" component={B2bAppointmentSettingServicesInGangtokPage} />
            <Route path="/b2b-lead-generation-services-in-andhra-pradesh" component={B2bLeadGenerationServicesInAndhraPradeshPage} />
            <Route path="/sales-outsourcing-services-in-kerala" component={SalesOutsourcingServicesInKeralaPage} />
            <Route path="/market-research-services-in-madhya-pradesh" component={MarketResearchServicesInMadhyaPradeshPage} />
            <Route path="/b2b-digital-visibility-services-in-nellore" component={B2bDigitalVisibilityServicesInNellorePage} />
            <Route path="/market-research-services-for-agrochemical-industries" component={MarketResearchServicesForAgrochemicalIndustriesPage} />
            <Route path="/b2b-appointment-setting-services-for-polymer-industries" component={B2bAppointmentSettingServicesForPolymerIndustriesPage} />
            <Route path="/b2b-lead-generation-services-for-automobile-companies" component={B2bLeadGenerationServicesForAutomobileCompaniesPage} />
            <Route path="/sales-outsourcing-services-in-thane" component={SalesOutsourcingServicesInThanePage} />
            <Route path="/account-mapping-services-in-navi-mumbai" component={AccountMappingServicesInNaviMumbaiPage} />
            <Route path="/sales-outsourcing-services-in-jalna" component={SalesOutsourcingServicesInJalnaPage} />
            <Route path="/b2b-lead-generation-services-for-metallurgy-companies" component={B2bLeadGenerationServicesForMetallurgyCompaniesPage} />
            <Route path="/account-mapping-services-for-refinery-industries" component={AccountMappingServicesForRefineryIndustriesPage} />
            <Route path="/b2b-appointment-setting-services-in-cuddalore" component={B2bAppointmentSettingServicesInCuddalorePage} />
            <Route path="/digital-visibility-and-authority-support-in-kharagpur" component={DigitalVisibilityAndAuthoritySupportInKharagpurPage} />
            <Route path="/b2b-lead-generation-services-for-iron-ore-companies" component={B2bLeadGenerationServicesForIronOreCompaniesPage} />
            <Route path="/market-research-and-account-mapping-services-for-hvac-companies" component={MarketResearchAndAccountMappingServicesForHvacCompaniesPage} />
            <Route path="/b2b-appointment-setting-services-in-amritsar" component={B2bAppointmentSettingServicesInAmritsarPage} />
            <Route path="/digital-visibility-and-authority-support-in-surat" component={DigitalVisibilityAndAuthoritySupportInSuratPage} />
            <Route path="/sales-outsourcing-services-in-andhra-pradesh" component={SalesOutsourcingServicesInAndhraPradeshPage} />
            <Route path="/b2b-lead-generation-services-for-petrochemical-companies-in-saudi-arabia" component={B2bLeadGenerationServicesForPetrochemicalCompaniesInSaudiArabiaPage} />
            <Route path="/b2b-appointment-setting-services-in-rajasthan" component={B2bAppointmentSettingServicesInRajasthanPage} />
            <Route path="/market-research-and-account-mapping-services-for-chemical-suppliers" component={MarketResearchAndAccountMappingServicesForChemicalSuppliersPage} />
            <Route path="/digital-visibility-and-authority-support-in-gcc" component={DigitalVisibilityAndAuthoritySupportInGccPage} />
            <Route path="/sales-outsourcing-services-in-indore" component={SalesOutsourcingServicesInIndorePage} />
            <Route path="/sales-outsourcing-services-in-rohtak" component={SalesOutsourcingServicesInRohtakPage} />
            <Route path="/b2b-appointment-setting-services-in-kerala" component={B2bAppointmentSettingServicesInKeralaPage} />
            <Route path="/market-research-and-account-mapping-services-for-electrical-equipment-manufacturers" component={MarketResearchAndAccountMappingServicesForElectricalEquipmentManufacturersPage} />
            <Route path="/digital-visibility-and-authority-support-in-singapore" component={DigitalVisibilityAndAuthoritySupportInSingaporePage} />
            <Route path="/b2b-lead-generation-services-for-ball-manufacturers-in-usa" component={B2bLeadGenerationServicesForBallManufacturersInUsaPage} />
            <Route path="/b2b-lead-generation-services-for-it-companies-in-canada" component={B2bLeadGenerationServicesForItCompaniesInCanadaPage} />
            <Route path="/sales-outsourcing-services-in-kochi" component={SalesOutsourcingServicesInKochiPage} />
            <Route path="/b2b-appointment-setting-services-in-tamil-nadu" component={B2bAppointmentSettingServicesInTamilNaduPage} />
            <Route path="/digital-visibility-and-authority-support-in-bahrain" component={DigitalVisibilityAndAuthoritySupportInBahrainPage} />
            <Route path="/market-research-and-account-mapping-services-for-semiconductor-companies" component={MarketResearchAndAccountMappingServicesForSemiconductorCompaniesPage} />
            <Route path="/sales-outsourcing-services-in-patna" component={SalesOutsourcingServicesInPatnaPage} />
            <Route path="/b2b-appointment-setting-services-in-karnataka" component={B2bAppointmentSettingServicesInKarnatakaPage} />
            <Route path="/market-research-and-account-mapping-services-for-hydraulic-companies" component={MarketResearchAndAccountMappingServicesForHydraulicCompaniesPage} />
            <Route path="/b2b-lead-generation-services-for-staffing-companies-in-usa" component={B2bLeadGenerationServicesForStaffingCompaniesInUsaPage} />
            <Route path="/digital-visibility-and-authority-support-in-indonesia" component={DigitalVisibilityAndAuthoritySupportInIndonesiaPage} />
            <Route path="/industrial-sales-outsourcing-services-in-chhattisgarh" component={IndustrialSalesOutsourcingServicesInChhattisgarhPage} />
            <Route path="/b2b-appointment-setting-services-in-raipur" component={B2bAppointmentSettingServicesInRaipurPage} />
            <Route path="/b2b-lead-generation-services-for-industrial-companies-in-germany" component={B2bLeadGenerationServicesForIndustrialCompaniesInGermanyPage} />
            <Route path="/market-research-and-account-mapping-services-for-packaging-companies" component={MarketResearchAndAccountMappingServicesForPackagingCompaniesPage} />
            <Route path="/digital-visibility-and-authority-support-in-sharjah" component={DigitalVisibilityAndAuthoritySupportInSharjahPage} />
            <Route path="/b2b-appointment-setting-services-in-udaipur" component={B2bAppointmentSettingServicesInUdaipurPage} />
            <Route path="/b2b-lead-generation-services-for-manufacturing-companies-in-australia" component={B2bLeadGenerationServicesForManufacturingCompaniesInAustraliaPage} />
            <Route path="/market-research-and-account-mapping-services-for-iron-ore-companies" component={MarketResearchAndAccountMappingServicesForIronOreCompaniesPage} />
            <Route path="/digital-visibility-and-authority-support-in-turkey" component={DigitalVisibilityAndAuthoritySupportInTurkeyPage} />
            <Route path="/sales-outsourcing-services-in-rajasthan" component={SalesOutsourcingServicesInRajasthanPage} />
            <Route path="/digital-visibility-and-authority-support-in-switzerland" component={DigitalVisibilityAndAuthoritySupportInSwitzerlandPage} />
            <Route path="/b2b-appointment-setting-services-in-vasai-virar" component={B2bAppointmentSettingServicesInVasaiVirarPage} />
            <Route path="/sales-outsourcing-services-in-assam" component={SalesOutsourcingServicesInAssamPage} />
            <Route path="/market-research-and-account-mapping-services-for-thermal-plastics-companies" component={MarketResearchAndAccountMappingServicesForThermalPlasticsCompaniesPage} />
            <Route path="/sales-outsourcing-services-in-jharkhand" component={SalesOutsourcingServicesInJharkhandPage} />
            <Route path="/b2b-lead-generation-services-for-testing-and-certification-companies-in-usa" component={B2bLeadGenerationServicesForTestingAndCertificationCompaniesInUsaPage} />
            <Route path="/market-research-and-account-mapping-services-for-real-estate-companies" component={MarketResearchAndAccountMappingServicesForRealEstateCompaniesPage} />
            <Route path="/digital-visibility-and-authority-support-in-sweden" component={DigitalVisibilityAndAuthoritySupportInSwedenPage} />
            <Route path="/b2b-appointment-setting-services-in-ranchi" component={B2bAppointmentSettingServicesInRanchiPage} />
            <Route path="/sales-outsourcing-services-in-uttar-pradesh" component={SalesOutsourcingServicesInUttarPradeshPage} />
            <Route path="/digital-visibility-and-authority-support-for-industrial-businesses-in-asia-pacific" component={DigitalVisibilityAndAuthoritySupportForIndustrialBusinessesInAsiaPacificPage} />
            <Route path="/b2b-appointment-setting-services-in-nellore" component={B2bAppointmentSettingServicesInNellorePage} />
            <Route path="/market-research-and-account-mapping-services-for-agrochemical-companies" component={MarketResearchAndAccountMappingServicesForAgrochemicalCompaniesPage} />
            <Route path="/b2b-lead-generation-services-for-green-chemical-companies-in-germany" component={B2bLeadGenerationServicesForGreenChemicalCompaniesInGermanyPage} />
            <Route path="/market-research-and-account-mapping-services-for-construction-companies" component={MarketResearchAndAccountMappingServicesForConstructionCompaniesPage} />
            <Route path="/digital-visibility-and-authority-support-for-b2b-companies-in-the-middle-east" component={DigitalVisibilityAndAuthoritySupportForB2bCompaniesInTheMiddleEastPage} />
            <Route path="/b2b-lead-generation-services-for-raw-materials-companies-in-italy" component={B2bLeadGenerationServicesForRawMaterialsCompaniesInItalyPage} />
            <Route path="/b2b-appointment-setting-services-in-mizoram" component={B2bAppointmentSettingServicesInMizoramPage} />
            <Route path="/sales-outsourcing-services-in-arunachal-pradesh" component={SalesOutsourcingServicesInArunachalPradeshPage} />
            <Route path="/digital-visibility-and-authority-support-in-belgium" component={DigitalVisibilityAndAuthoritySupportInBelgiumPage} />
            <Route path="/sales-outsourcing-services-in-ghaziabad" component={SalesOutsourcingServicesInGhaziabadPage} />
            <Route path="/b2b-appointment-setting-services-in-sikkim" component={B2bAppointmentSettingServicesInSikkimPage} />
            <Route path="/market-research-and-account-mapping-services-for-trucking-companies" component={MarketResearchAndAccountMappingServicesForTruckingCompaniesPage} />
            <Route path="/b2b-lead-generation-services-in-guwahati" component={B2bLeadGenerationServicesInGuwahatiPage} />
            <Route path="/digital-visibility-and-authority-support-in-jordan" component={DigitalVisibilityAndAuthoritySupportInJordanPage} />
            <Route path="/account-based-marketing-services-in-sikkim" component={AccountBasedMarketingServicesInSikkimPage} />
            <Route path="/sales-outsourcing-services-in-baleshwar" component={SalesOutsourcingServicesInBaleshwarPage} />
            <Route path="/b2b-lead-generation-services-for-trucking-companies" component={B2bLeadGenerationServicesForTruckingCompaniesPage} />
            <Route path="/market-research-and-account-mapping-services-in-guwahati" component={MarketResearchAndAccountMappingServicesInGuwahatiPage} />
            <Route path="/how-glass-manufacturers-can-get-more-enquiries" component={HowGlassManufacturersCanGetMoreEnquiriesPage} />
            <Route path="/how-pipe-manufactures-gets-more-leads" component={HowPipeManufacturesGetsMoreLeadsPage} />
            <Route path="/how-b2b-it-companies-can-get-more-appointments" component={HowB2bItCompaniesCanGetMoreAppointmentsPage} />
            <Route path="/digital-visibility-authority-support-in-kuwait" component={DigitalVisibilityAuthoritySupportInKuwaitPage} />
            <Route path="/account-based-marketing-services-in-tripura" component={AccountBasedMarketingServicesInTripuraPage} />
            <Route path="/market-research-account-mapping-services-in-mizoram" component={MarketResearchAccountMappingServicesInMizoramPage} />
            <Route path="/sales-outsourcing-services-in-bhubaneswar" component={SalesOutsourcingServicesInBhubaneswarPage} />
            <Route path="/digital-visibility-authority-support-in-malaysia" component={DigitalVisibilityAuthoritySupportInMalaysiaPage} />
            <Route path="/b2b-lead-generation-services-for-sourcing-companies" component={B2bLeadGenerationServicesForSourcingCompaniesPage} />
            <Route path="/digital-visibility-authority-support-in-denmark" component={DigitalVisibilityAuthoritySupportInDenmarkPage} />
            <Route path="/sales-outsourcing-services-in-asansol" component={SalesOutsourcingServicesInAsansolPage} />
            <Route path="/b2b-lead-generation-services-for-renovation-companies" component={B2bLeadGenerationServicesForRenovationCompaniesPage} />
            <Route path="/account-based-marketing-services-in-mizoram" component={AccountBasedMarketingServicesInMizoramPage} />
            <Route path="/market-research-account-mapping-services-in-goa" component={MarketResearchAccountMappingServicesInGoaPage} />
            <Route path="/how-tinplate-manufacturing-can-generate-more-quality-leads-and-enquiries" component={HowTinplateManufacturingCanGenerateMoreQualityLeadsAndEnquiriesPage} />
            <Route path="/how-tool-steel-manufacturers-can-generate-domestic-and-international-b2b-appointments" component={HowToolSteelManufacturersCanGenerateDomesticAndInternationalB2bAppointmentsPage} />
            <Route path="/why-pvc-manufacturers-need-sales-outsourcing-services" component={WhyPvcManufacturersNeedSalesOutsourcingServicesPage} />
            <Route path="/b2b-digital-marketing-for-engineering-plastics-industry" component={B2bDigitalMarketingForEngineeringPlasticsIndustryPage} />
            <Route path="/how-rotational-moulding-can-get-domestic-and-international-b2b-appointments" component={HowRotationalMouldingCanGetDomesticAndInternationalB2bAppointmentsPage} />
            <Route path="/why-plastic-pipes-and-fittings-need-sales-outsourcing-services" component={WhyPlasticPipesAndFittingsNeedSalesOutsourcingServicesPage} />
            <Route path="/b2b-digital-marketing-for-rail-and-special-steel-products" component={B2bDigitalMarketingForRailAndSpecialSteelProductsPage} />
            <Route path="/how-can-plastic-extrusion-can-generate-more-quality-leads" component={HowCanPlasticExtrusionCanGenerateMoreQualityLeadsPage} />
            <Route path="/market-research-account-mapping-services-for-structural-steel-sections" component={MarketResearchAccountMappingServicesForStructuralSteelSectionsPage} />
            <Route path="/b2b-digital-marketing-for-brass-and-bronze-manufacturing" component={B2bDigitalMarketingForBrassAndBronzeManufacturingPage} />
            <Route path="/why-magnesium-products-need-sales-outsourcing-services" component={WhyMagnesiumProductsNeedSalesOutsourcingServicesPage} />
            <Route path="/how-zinc-production-and-die-casting-can-get-more-leads" component={HowZincProductionAndDieCastingCanGetMoreLeadsPage} />
            <Route path="/how-nickel-and-specialty-alloys-can-get-domestic-and-international-b2b-appointments" component={HowNickelAndSpecialtyAlloysCanGetDomesticAndInternationalB2bAppointmentsPage} />
            <Route path="/market-research-account-mapping-services-for-tool-steel-manufacturing" component={MarketResearchAccountMappingServicesForToolSteelManufacturingPage} />
            <Route path="/b2b-digital-marketing-for-industrial-ovens-and-furnaces" component={B2bDigitalMarketingForIndustrialOvensAndFurnacesPage} />
            <Route path="/market-research-account-mapping-services-for-blowers-and-industrial-fans" component={MarketResearchAccountMappingServicesForBlowersAndIndustrialFansPage} />
            <Route path="/how-to-improve-sales-for-vacuum-pumps-and-systems" component={HowToImproveSalesForVacuumPumpsAndSystemsPage} />
            <Route path="/why-industrial-cleaning-machinery-need-lead-generation-services" component={WhyIndustrialCleaningMachineryNeedLeadGenerationServicesPage} />
            <Route path="/how-to-get-best-appointments-for-power-generation-equipment" component={HowToGetBestAppointmentsForPowerGenerationEquipmentPage} />
            <Route path="/why-cranes-and-hoists-need-lead-generation-services" component={WhyCranesAndHoistsNeedLeadGenerationServicesPage} />
            <Route path="/b2b-digital-marketing-for-material-handling-machinery" component={B2bDigitalMarketingForMaterialHandlingMachineryPage} />
            <Route path="/how-to-get-best-appointments-for-refrigeration-and-cooling-machinery" component={HowToGetBestAppointmentsForRefrigerationAndCoolingMachineryPage} />
            <Route path="/how-to-improve-sales-for-surface-treatment-machinery" component={HowToImproveSalesForSurfaceTreatmentMachineryPage} />
            <Route path="/market-research-account-mapping-services-for-agricultural-machinery" component={MarketResearchAccountMappingServicesForAgriculturalMachineryPage} />
            <Route path="/powerful-strategies-to-boost-your-construction-sales" component={PowerfulStrategiesToBoostYourConstructionSalesPage} />
            <Route path="/how-can-gear-manufacturing-companies-get-more-b2b-appointments" component={HowCanGearManufacturingCompaniesGetMoreB2bAppointmentsPage} />
            <Route path="/why-do-grinding-and-honing-companies-need-b2b-digital-marketings" component={WhyDoGrindingAndHoningCompaniesNeedB2bDigitalMarketingsPage} />
            <Route path="/how-can-market-research-generate-more-b2b-opportunities-for-powder-coating-companies" component={HowCanMarketResearchGenerateMoreB2bOpportunitiesForPowderCoatingCompaniesPage} />
            <Route path="/what-are-the-benefits-of-b2b-lead-generation-for-hydraulic-press-companies" component={WhatAreTheBenefitsOfB2bLeadGenerationForHydraulicPressCompaniesPage} />
            <Route path="/how-can-we-improve-leads-for-seamless-steel-pipes" component={HowCanWeImproveLeadsForSeamlessSteelPipesPage} />
            <Route path="/looking-for-more-b2b-appointments-for-your-metal-spinning-industries" component={LookingForMoreB2bAppointmentsForYourMetalSpinningIndustriesPage} />
            <Route path="/b2b-digital-marketing-for-plastic-masterbatches" component={B2bDigitalMarketingForPlasticMasterbatchesPage} />
            <Route path="/powerful-strategies-to-boost-your-cold-forging-sales-across-world" component={PowerfulStrategiesToBoostYourColdForgingSalesAcrossWorldPage} />
            <Route path="/how-can-market-research-generate-more-b2b-opportunities-for-steel-bars-and-rods-companies" component={HowCanMarketResearchGenerateMoreB2bOpportunitiesForSteelBarsAndRodsCompaniesPage} />
            <Route path="/how-can-we-improve-leads-for-power-generation-equipment" component={HowCanWeImproveLeadsForPowerGenerationEquipmentPage} />
            <Route path="/how-can-market-research-generate-more-b2b-opportunities-for-cranes-and-hoists" component={HowCanMarketResearchGenerateMoreB2bOpportunitiesForCranesAndHoistsPage} />
            <Route path="/b2b-digital-marketing-for-special-purpose-machines-spm" component={B2bDigitalMarketingForSpecialPurposeMachinesSpmPage} />
            <Route path="/looking-for-more-b2b-appointments-for-your-agricultural-machinery-industries" component={LookingForMoreB2bAppointmentsForYourAgriculturalMachineryIndustriesPage} />
            <Route path="/powerful-strategies-to-boost-your-industrial-ovens-and-furnaces-sales-across-world" component={PowerfulStrategiesToBoostYourIndustrialOvensAndFurnacesSalesAcrossWorldPage} />
            <Route path="/b2b-digital-marketing-for-edm-and-wire-cut-machines" component={B2bDigitalMarketingForEdmAndWireCutMachinesPage} />
            <Route path="/how-can-market-research-generate-more-b2b-opportunities-for-waterjet-cutting-machines" component={HowCanMarketResearchGenerateMoreB2bOpportunitiesForWaterjetCuttingMachinesPage} />
            <Route path="/lead-generation-strategies-for-surface-treatment-machinery" component={LeadGenerationStrategiesForSurfaceTreatmentMachineryPage} />
            <Route path="/how-woodworking-machinery-can-get-domestic-and-international-b2b-appointments" component={HowWoodworkingMachineryCanGetDomesticAndInternationalB2bAppointmentsPage} />
            <Route path="/powerful-strategies-to-boost-your-construction-machinery-sales-across-world" component={PowerfulStrategiesToBoostYourConstructionMachinerySalesAcrossWorldPage} />
            <Route path="/how-can-market-research-generate-more-b2b-opportunities-for-printing-and-converting-machinery" component={HowCanMarketResearchGenerateMoreB2bOpportunitiesForPrintingAndConvertingMachineryPage} />
            <Route path="/lead-generation-strategies-for-compressors-and-compressed-air-equipment" component={LeadGenerationStrategiesForCompressorsAndCompressedAirEquipmentPage} />
            <Route path="/powerful-strategies-to-boost-your-rubber-processing-machinery-sales-across-world" component={PowerfulStrategiesToBoostYourRubberProcessingMachinerySalesAcrossWorldPage} />
            <Route path="/how-mining-and-quarrying-machinery-can-get-domestic-and-international-b2b-appointments" component={HowMiningAndQuarryingMachineryCanGetDomesticAndInternationalB2bAppointmentsPage} />
            <Route path="/b2b-digital-marketing-for-boilers-and-steam-generation-equipment" component={B2bDigitalMarketingForBoilersAndSteamGenerationEquipmentPage} />
            <Route>
              <PageTransition locationKey="not-found"><NotFound /></PageTransition>
            </Route>
            {/* end PSEO pages */}
          </Switch>
        </AnimatePresence>
      </RoutedErrorBoundary>
    </Layout>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    if (globalLenis) {
      globalLenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);
  return null;
}

function useLenis() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    globalLenis = lenis;
    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      globalLenis = null;
    };
  }, []);
}

function App() {
  useLenis();
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <ContactModalProvider>
              <Router />
            </ContactModalProvider>
          </WouterRouter>
          <Toaster />
          <CustomCursor />
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
