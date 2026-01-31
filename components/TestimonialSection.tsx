import { Star, Quote } from 'lucide-react';
import { Testimonial } from '@/types';

interface TestimonialSectionProps {
  testimonials: Testimonial[];
}

export default function TestimonialSection({ testimonials }: TestimonialSectionProps) {
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">
            What Our Customers Say
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what real customers have to say about their experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => {
            const photoUrl = testimonial.metadata?.photo?.imgix_url;
            const rating = testimonial.metadata?.rating || 5;
            
            return (
              <div
                key={testimonial.id}
                className="glass-card p-6 hover:border-primary-500/30 transition-all duration-300"
              >
                {/* Quote Icon */}
                <Quote className="w-10 h-10 text-primary-500/30 mb-4" />
                
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < rating
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-gray-700'
                      }`}
                    />
                  ))}
                </div>
                
                {/* Quote */}
                <p className="text-gray-300 mb-6 line-clamp-4">
                  &ldquo;{testimonial.metadata.quote}&rdquo;
                </p>
                
                {/* Customer */}
                <div className="flex items-center gap-3">
                  {photoUrl ? (
                    <img
                      src={`${photoUrl}?w=96&h=96&fit=crop&auto=format,compress`}
                      alt={testimonial.metadata.customer_name}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-500/20"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                      <span className="text-white font-bold text-lg">
                        {testimonial.metadata.customer_name.charAt(0)}
                      </span>
                    </div>
                  )}
                  <div>
                    <div className="text-white font-medium">
                      {testimonial.metadata.customer_name}
                    </div>
                    <div className="text-sm text-gray-500">Verified Buyer</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}