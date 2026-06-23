import AnimatedCounter from './AnimatedCounter';
import React from 'react';

export interface CounterItem {
  id: number;
  title: string;
  count: number;
  suffix: string;
  dataDelay: string;
}

const counter_data: CounterItem[] = [
  {
    id: 1,
    title: "Clients Satisfied and\nRepeating",
    count: 98,
    suffix: '%',
    dataDelay: ".3"
  },
  {
    id: 2,
    title: "Years of\nExperience",
    count: 25,
    suffix: '+',
    dataDelay: ".5"
  },
];

const HomeMainCounter = ({ counterData = counter_data }: { counterData?: CounterItem[] }) => {
  return (
    <div className="row">
      {counterData.map((item) => (
        <div className="col-md-6 col-sm-6" key={item.id}>
          <div className="tp-about-funcact-item tp_fade_anim mb-30" data-delay={item.dataDelay}>
              <span><AnimatedCounter min={0} max={item.count} />{item.suffix}</span>
            <p>
              {item.title.split('\n').map((line, index) => (
                <React.Fragment key={index}>
                  {line}
                  <br />
                </React.Fragment>
              ))}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HomeMainCounter;
