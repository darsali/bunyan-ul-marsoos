import { FC } from "react"

import { DUMMY_FAQS } from "@/constants/faqs"

import { FAQ } from "./components"

export const Faqs: FC = () => {
  return (
    <section className="section py-16 md:py-24 lg:py-32" id="faqs">
      <div className="w-full px-4 md:px-8 lg:max-w-7xl lg:mx-auto lg:px-8">
        <h2 className="text-4xl md:text-7xl lg:text-8xl">FAQs</h2>
        <div className="mt-10 md:mt-16 lg:mt-20">
          {DUMMY_FAQS.map(({ question, answer }, faqIndex) => (
            <FAQ
              key={question}
              question={question}
              answer={answer}
              faqIndex={faqIndex}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
