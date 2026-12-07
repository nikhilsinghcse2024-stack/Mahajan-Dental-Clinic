import React from 'react';
import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { CLINIC_HOURS, CLINIC_INFO } from '../data/site';
import { useClinicStatus } from '../hooks/useClinicStatus';
import { trackEvent } from '../lib/analytics';
import { Button } from '../components/ui/Button';
import { Section } from '../components/ui/Section';

export function LocationSection() {
  const { todaySchedule } = useClinicStatus();

  return (
    <Section id="location" tone="porcelain" ariaLabelledBy="location-heading">
      <div className="max-w-2xl mb-10 sm:mb-12">
        <p className="text-sm font-medium text-[#1F6F78] mb-2">
          Visit the Clinic · Sadar Bazar, Agra Cantt
        </p>
        <h2
          id="location-heading"
          className="font-display text-3xl sm:text-4xl text-[#0C2233] leading-tight"
        >
          {CLINIC_INFO.address.landmark}
        </h2>
        <p className="mt-3 text-base text-[#5B6B73]">{CLINIC_INFO.address.full}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Embedded Google Map */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="flex-1 rounded-2xl overflow-hidden border border-[#0C2233]/10 bg-[#E6F0EF] min-h-[300px] sm:min-h-[380px]">
            <iframe
              title="Map showing Mahajan Multispeciality Dental & Facial Esthetic Center in Sadar Bazar, Agra"
              src={CLINIC_INFO.maps.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[300px] sm:min-h-[380px] border-0"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button
              href={CLINIC_INFO.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('directions_click', { location: 'location_section' })}
            >
              <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Get Directions</span>
            </Button>

            <Button
              variant="outline"
              href={CLINIC_INFO.phone.telHref}
              onClick={() => trackEvent('cta_call_click', { location: 'location_section' })}
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Call {CLINIC_INFO.phone.display}</span>
            </Button>
          </div>
        </div>

        {/* Right: Structured Split-Shift Hours Table */}
        <div className="lg:col-span-6 rounded-2xl bg-white border border-[#0C2233]/10 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 pb-4 border-b border-[#0C2233]/10">
              <Clock className="w-5 h-5 text-[#1F6F78]" aria-hidden="true" />
              <h3 className="font-display text-2xl text-[#0C2233]">Clinic Timings</h3>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm sm:text-[15px]">
                <caption className="sr-only">
                  Weekly split-shift opening hours for Mahajan Multispeciality Dental & Facial Esthetic Center
                </caption>
                <thead>
                  <tr className="border-b border-[#0C2233]/10 text-xs text-[#5B6B73]">
                    <th scope="col" className="py-2.5 pr-4 font-medium">
                      Day
                    </th>
                    <th scope="col" className="py-2.5 pr-4 font-medium">
                      Afternoon
                    </th>
                    <th scope="col" className="py-2.5 font-medium">
                      Evening
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0C2233]/8">
                  {CLINIC_HOURS.map((day) => {
                    const isToday = day.key === todaySchedule.key;
                    const afternoon = day.shifts[0]?.label ?? 'Closed';
                    const evening = day.shifts[1]?.label ?? 'Closed';
                    const eveningClosed = day.shifts.length < 2;

                    return (
                      <tr
                        key={day.key}
                        className={isToday ? 'bg-[#E6F0EF]/55 font-medium text-[#0C2233]' : ''}
                      >
                        <td className="py-3 pr-4 whitespace-nowrap">
                          <span>{day.dayName}</span>
                          {isToday && (
                            <span className="ml-2 text-xs text-[#1F6F78]">(Today)</span>
                          )}
                        </td>
                        <td className="py-3 pr-4 tabular-nums whitespace-nowrap text-[#0C2233]">
                          {afternoon}
                        </td>
                        <td
                          className={`py-3 tabular-nums whitespace-nowrap ${
                            eveningClosed ? 'text-[#5B6B73]' : 'text-[#0C2233]'
                          }`}
                        >
                          {evening}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#0C2233]/10 flex items-start gap-3 text-sm text-[#5B6B73]">
            <MapPin className="w-5 h-5 text-[#BFA06A] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              Landmark: <span className="text-[#0C2233] font-medium">{CLINIC_INFO.address.landmark}</span>.
              Please note that Tuesday and Sunday consultations operate during afternoon
              hours (12:00 PM – 4:30 PM) only.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
