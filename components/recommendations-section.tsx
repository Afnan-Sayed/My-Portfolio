import { Quote, Star } from "lucide-react"

export function RecommendationsSection() {
  const recommendations = [
    {
      name: "Mohamed Torkey",
      title: "Certified Trainer & Facilitator | Soft Skills & Freelancing Expert | Human Rights & Inclusion Advocate",
      content:
        "I had the pleasure of training Afnan during the Summer Soft Skills Program delivered by the National Telecommunication Institute (NTI) in collaboration with Career 180. From the very beginning, Afnan stood out as one of the most committed and thoughtful participants in the cohort. She brought a high level of focus, curiosity, and a genuine desire to learn and grow—both personally and professionally. What impressed me most was her ability to reflect deeply, engage meaningfully in discussions, and apply feedback with maturity and openness. She approaches every challenge with a positive mindset and a clear willingness to improve. Afnan has great potential, and I truly believe she’s on a path to a successful future. I look forward to seeing all the amazing things she’ll accomplish. Highly recommended!",
    },
    {
      name: "Hager Mahmmoud",
      title: "Teaching assistant at Faculty of Computers and AI, Cairo University",
      content:
        "I had the pleasure of teaching Afnan, and I can confidently say she is one of the most hardworking and dedicated students I’ve met. She always puts in great effort to understand the material, not just memorize it. Afnan doesn’t stop at what she learns in class, she always goes the extra mile, researches more, and tries to fully understand the concepts.On a personal level, Afnan is very polite, respectful, and well mannered. She’s cooperative with her teammates and always willing to help others. Her positive attitude and strong work ethic make her stand out. I truly believe she has a bright future ahead of her, and I fully recommend her for any opportunity she applies for.",
    },
    {
      name: "Jana Abdallah",
      title: "Backend Developer | SWE Intern @Valeo |Ex Vodafone Intern | Software Engineering Student at Cairo University",
      content:
        "I had the chance to work with Afnan on the same team, and she was always very friendly, collaborative, and easy to work with. She maintained a positive attitude throughout and was always willing to support her teammates. It was a pleasure working with her!",
    },
  ]

  return (
    <section id="recommendations" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Recommendations</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.map((rec, index) => (
            <div key={index} className="bg-card rounded-lg p-6 shadow-lg border relative">
              <Quote className="absolute top-4 right-4 h-6 w-6 text-primary/20" />

              <div className="flex items-center mb-4">
                {[...Array(rec.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-muted-foreground mb-4 italic">"{rec.content}"</p>

              <div className="border-t pt-4">
                <h4 className="font-semibold text-foreground">{rec.name}</h4>
                <p className="text-sm text-muted-foreground">{rec.title}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href="https://www.linkedin.com/in/afnan-sayed-5354a0262/details/recommendations/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
          >
            See more recommendations on LinkedIn
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
