import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CatalogCategory,
  DesignCollection,
  INITIAL_PROPERTIES,
  NavView,
  Property,
} from './data/properties';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SearchFilterBar, SearchFilters } from './components/SearchFilterBar';
import { StatsAndCategorySection } from './components/StatsAndCategorySection';
import { FeaturedProperties } from './components/FeaturedProperties';
import { CuratedSpacesStrip } from './components/CuratedSpacesStrip';
import { StagesWheelSection } from './components/StagesWheelSection';
import { DesignWheelSection } from './components/DesignWheelSection';
import { ZigZagShowcases } from './components/ZigZagShowcases';
import { EditorialSections } from './components/EditorialSections';
import { ValuePillars } from './components/ValuePillars';
import { PropertiesView } from './components/PropertiesView';
import { BuyView } from './components/BuyView';
import { SellView } from './components/SellView';
import { AboutView } from './components/AboutView';
import { ResourcesView } from './components/ResourcesView';
import { Footer } from './components/Footer';
import { ConsultationModal, ConsultMode } from './components/ConsultationModal';
import { VideoTheaterModal } from './components/VideoTheaterModal';
import { PropertyDetailModal } from './components/PropertyDetailModal';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_FILTERS: SearchFilters = {
  location: 'Any Location',
  propertyType: 'Any Type',
  priceRange: '$500k - $10M+',
};

const PAGE_SIZE = 4;

type PropertiesTab =
  | 'All'
  | 'Modern Villas'
  | 'Sky Penthouses'
  | 'Waterfront Estates'
  | 'Custom Homes';

function mapCatalogCategoryToTab(cat: CatalogCategory): PropertiesTab {
  if (cat === 'Villas') return 'Modern Villas';
  if (cat === 'Penthouses' || cat === 'Apartments') return 'Sky Penthouses';
  if (cat === 'Waterfront' || cat === 'Estates') return 'Waterfront Estates';
  if (cat === 'Custom Homes') return 'Custom Homes';
  return 'All';
}

function matchesPriceRange(property: Property, priceRange: string): boolean {
  if (priceRange === '$500k - $10M+') return true;
  if (priceRange === 'Luxury Lease') return property.status === 'FOR RENT';
  if (property.status === 'FOR RENT') return false;
  if (priceRange === 'Under $5M') return property.price < 5_000_000;
  if (priceRange === '$5M - $10M') {
    return property.price >= 5_000_000 && property.price <= 10_000_000;
  }
  if (priceRange === '$10M+') return property.price > 10_000_000;
  return true;
}

export function App() {
  const contentRef = useRef<HTMLDivElement>(null);

  const [activeView, setActiveView] = useState<NavView>('home');
  const [propertiesTab, setPropertiesTab] = useState<PropertiesTab>('All');
  const [properties, setProperties] = useState<Property[]>(INITIAL_PROPERTIES);

  const [draftFilters, setDraftFilters] = useState<SearchFilters>(DEFAULT_FILTERS);
  const [activeFilters, setActiveFilters] = useState<SearchFilters>(DEFAULT_FILTERS);
  const [currentPage, setCurrentPage] = useState(0);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const [consultOpen, setConsultOpen] = useState(false);
  const [consultTopic, setConsultTopic] = useState('Private Buyer Consultation');
  const [consultMode, setConsultMode] = useState<ConsultMode>('Schedule a Visit');
  const [theaterOpen, setTheaterOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  // Dynamic GSAP Scroll-Reveal & Parallax Animations whenever the active view renders
  useEffect(() => {
    const container = contentRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.js-reveal-up').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.js-reveal-left').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: -36, y: 18 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.js-reveal-right').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: 36, y: 18 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.js-reveal-grid').forEach((grid) => {
        const cards = grid.querySelectorAll<HTMLElement>('.js-reveal-card');
        if (!cards.length) return;
        gsap.fromTo(
          cards,
          { opacity: 0, y: 44 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: grid,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.js-parallax-img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement ?? img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, contentRef);

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [activeView]);

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      if (
        activeFilters.location !== 'Any Location' &&
        property.location !== activeFilters.location
      ) {
        return false;
      }
      if (
        activeFilters.propertyType !== 'Any Type' &&
        property.type !== activeFilters.propertyType
      ) {
        return false;
      }
      if (!matchesPriceRange(property, activeFilters.priceRange)) {
        return false;
      }
      return true;
    });
  }, [properties, activeFilters]);

  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages - 1);

  const visibleProperties = useMemo(() => {
    const start = safePage * PAGE_SIZE;
    return filteredProperties.slice(start, start + PAGE_SIZE);
  }, [filteredProperties, safePage]);

  const hasActiveFilters =
    activeFilters.location !== DEFAULT_FILTERS.location ||
    activeFilters.propertyType !== DEFAULT_FILTERS.propertyType ||
    activeFilters.priceRange !== DEFAULT_FILTERS.priceRange;

  const handleNavigate = (view: NavView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPropertiesWithCategory = (cat: CatalogCategory) => {
    setPropertiesTab(mapCatalogCategoryToTab(cat));
    handleNavigate('properties');
  };

  const handleOpenConsultation = (
    topic = 'Private Buyer Consultation',
    mode: ConsultMode = 'Schedule a Visit'
  ) => {
    setConsultTopic(topic);
    setConsultMode(mode);
    setConsultOpen(true);
  };

  const handleCustomizeDesign = (design: DesignCollection) => {
    handleOpenConsultation(
      `Custom Design Inquiry: ${design.title} (${design.sqftDisplay})`,
      'Custom Build'
    );
  };

  const handleReserveProperty = (propertyId: string) => {
    const matchingIds =
      propertyId === 'hillside-estate' || propertyId === 'hillside-estate-card'
        ? ['hillside-estate', 'hillside-estate-card']
        : [propertyId];

    setProperties((prev) =>
      prev.map((item) =>
        matchingIds.includes(item.id)
          ? {
              ...item,
              title: item.id === 'hillside-estate-card' ? 'The Hillside Estate' : item.title,
              status: 'RESERVED / PURCHASED',
              soldSummary:
                item.soldSummary ??
                'Reserved directly via HEENA Private Acquisition Desk. Escrow & walkthrough dossier active.',
            }
          : item
      )
    );
    setSelectedProperty((prev) =>
      prev && matchingIds.includes(prev.id)
        ? { ...prev, status: 'RESERVED / PURCHASED' }
        : prev
    );
  };

  const handleAddListing = (newProperty: Property) => {
    setProperties((prev) => [newProperty, ...prev]);
  };

  const handleSearch = () => {
    setActiveFilters(draftFilters);
    setCurrentPage(0);
    const target = document.getElementById('properties');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleResetFilters = () => {
    setDraftFilters(DEFAULT_FILTERS);
    setActiveFilters(DEFAULT_FILTERS);
    setCurrentPage(0);
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-[#0A0F1A] text-white">
      <Navbar
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenConsultation={(topic) => handleOpenConsultation(topic)}
      />

      <main ref={contentRef}>
        {activeView === 'home' && (
          <>
            {/* Strictly Contained Hero Section with Pinned Photo-to-Video Scroll Scrubbing */}
            <HeroSection
              isHeroReserved={
                properties.find((p) => p.id === 'hillside-estate-card')?.status ===
                'RESERVED / PURCHASED'
              }
              onExploreProperties={() => handleOpenPropertiesWithCategory('All')}
              onWatchVideo={() => setTheaterOpen(true)}
              onViewProperty={(property) => setSelectedProperty(property)}
            />

            {/* Lower Sections: Solid Dark Midnight Navy-Black Backdrop (Zero Hero Media Reuse) */}
            <div className="relative z-20 overflow-x-clip bg-gradient-to-b from-[#0A0F1A] via-[#0F1729] to-[#0A0F1A]">
              <SearchFilterBar
                filters={draftFilters}
                onChange={(next) => {
                  setDraftFilters(next);
                  setActiveFilters(next);
                  setCurrentPage(0);
                }}
                onSearch={handleSearch}
              />

              <StatsAndCategorySection
                onSelectCategory={(cat) => handleOpenPropertiesWithCategory(cat)}
              />

              <FeaturedProperties
                properties={visibleProperties}
                totalAvailable={properties.length}
                currentPage={safePage}
                totalPages={totalPages}
                hasActiveFilters={hasActiveFilters}
                savedIds={savedIds}
                onPageChange={(page) => setCurrentPage(page)}
                onOpenCatalog={() => handleOpenPropertiesWithCategory('All')}
                onResetFilters={handleResetFilters}
                onToggleSave={handleToggleSave}
                onSelectProperty={(property) => setSelectedProperty(property)}
              />

              <CuratedSpacesStrip
                properties={properties}
                onSelectProperty={(property) => setSelectedProperty(property)}
                onExploreMatchingHomes={() => handleOpenPropertiesWithCategory('All')}
              />

              <StagesWheelSection
                onConsultStage={(stageTitle) =>
                  handleOpenConsultation(stageTitle, 'Custom Build')
                }
              />

              <DesignWheelSection onCustomizeDesign={handleCustomizeDesign} />

              <ZigZagShowcases
                properties={properties}
                onSelectProperty={(property) => setSelectedProperty(property)}
              />

              <EditorialSections
                properties={properties}
                onSelectProperty={(property) => setSelectedProperty(property)}
                onSelectCategory={(cat) => handleOpenPropertiesWithCategory(cat)}
                onOpenConsultation={(topic) => handleOpenConsultation(topic)}
              />

              <ValuePillars onSelectPillar={(topic) => handleOpenConsultation(topic)} />
            </div>
          </>
        )}

        {activeView === 'properties' && (
          <PropertiesView
            key={propertiesTab}
            properties={properties}
            savedIds={savedIds}
            initialFilter={propertiesTab}
            onToggleSave={handleToggleSave}
            onSelectProperty={(property) => setSelectedProperty(property)}
            onOpenConsultation={(topic) => handleOpenConsultation(topic, 'Custom Build')}
          />
        )}

        {activeView === 'buy' && (
          <BuyView
            properties={properties}
            onReserveProperty={handleReserveProperty}
            onSelectProperty={(property) => setSelectedProperty(property)}
            onBuildCustomVilla={(topic) => handleOpenConsultation(topic, 'Custom Build')}
          />
        )}

        {activeView === 'sell' && (
          <SellView
            properties={properties}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onSelectProperty={(property) => setSelectedProperty(property)}
            onAddListing={handleAddListing}
          />
        )}

        {activeView === 'about' && (
          <AboutView onOpenConsultation={(topic) => handleOpenConsultation(topic)} />
        )}

        {activeView === 'resources' && (
          <ResourcesView onOpenConsultation={(topic) => handleOpenConsultation(topic)} />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenConsultation={(topic) => handleOpenConsultation(topic)}
      />

      <ConsultationModal
        isOpen={consultOpen}
        initialTopic={consultTopic}
        initialMode={consultMode}
        onClose={() => setConsultOpen(false)}
      />

      <VideoTheaterModal
        isOpen={theaterOpen}
        onClose={() => setTheaterOpen(false)}
        onBookTour={() =>
          handleOpenConsultation('The Hillside Estate — Private Tour', 'Schedule a Visit')
        }
      />

      <PropertyDetailModal
        property={selectedProperty}
        allProperties={properties}
        onSelectProperty={(property) => setSelectedProperty(property)}
        onReserveProperty={handleReserveProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </div>
  );
}

export default App;
