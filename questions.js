const LECTURES_DATA = {
  "6": {
    id: "6",
    titleEn: "Lecture 6: Intro to Probabilistic Robotics",
    titleAr: "المحاضرة 6: مقدمة في الروبوتات الاحتمالية",
    descEn: "Covers the key philosophy of Probabilistic Robotics, discrete and continuous random variables, joint/conditional probabilities, independence, total probability, and Bayes Rule basics.",
    descAr: "تغطي الفلسفة الأساسية للروبوتات الاحتمالية، المتغيرات العشوائية المنفصلة والمستمرة، الاحتمالات المشتركة والشرطية، الاستقلالية، الاحتمال الكلي، وقاعدة بايز.",
    questions: [
      {
        id: 1,
        question: "What is the key idea of Probabilistic Robotics?",
        options: {
          A: "Explicit representation of uncertainty",
          B: "Eliminating all uncertainty",
          C: "Building maps automatically",
          D: "Controlling robot motion"
        },
        answer: "A",
        explanation: "Probabilistic Robotics relies on the idea of explicitly representing and managing uncertainty using probability theory rather than ignoring it."
      },
      {
        id: 2,
        question: "In probability theory, P(A) denotes:",
        options: {
          A: "Probability that A is true",
          B: "Probability that A is false",
          C: "Conditional probability",
          D: "Joint probability"
        },
        answer: "A",
        explanation: "P(A) represents the probability that the event or statement A is true."
      },
      {
        id: 3,
        question: "A random variable is:",
        options: {
          A: "A variable with uncertain value",
          B: "A fixed measurement",
          C: "A control command",
          D: "A sensor model"
        },
        answer: "A",
        explanation: "A random variable is a variable whose actual value is subject to variations due to chance or uncertainty."
      },
      {
        id: 4,
        question: "A discrete random variable takes values from:",
        options: {
          A: "A countable set",
          B: "A continuous interval",
          C: "Infinite dimensions",
          D: "A probability density"
        },
        answer: "A",
        explanation: "Discrete random variables can only take values from a finite or countably infinite set of outcomes."
      },
      {
        id: 5,
        question: "P(X = xi) in the discrete case is called:",
        options: {
          A: "Probability Mass Function",
          B: "Probability Density Function",
          C: "Transition Function",
          D: "Observation Function"
        },
        answer: "A",
        explanation: "In discrete probability distributions, the function mapping outcomes to their probabilities is called the Probability Mass Function (PMF)."
      },
      {
        id: 6,
        question: "A continuous random variable takes values from:",
        options: {
          A: "A continuum",
          B: "A finite set",
          C: "A discrete set",
          D: "A countable set"
        },
        answer: "A",
        explanation: "Continuous random variables can take any real value within a continuous range or interval (continuum)."
      },
      {
        id: 7,
        question: "p(x) in the continuous case is called:",
        options: {
          A: "Probability Density Function",
          B: "Probability Mass Function",
          C: "Transition Probability",
          D: "Sensor Model"
        },
        answer: "A",
        explanation: "For continuous variables, the probability of any single point is zero; we use a Probability Density Function (PDF) to find probabilities over ranges via integration."
      },
      {
        id: 8,
        question: "In the discrete case, probabilities must:",
        options: {
          A: "Sum to one",
          B: "Sum to zero",
          C: "Be independent",
          D: "Be equal"
        },
        answer: "A",
        explanation: "The sum of the probabilities of all mutually exclusive outcomes in a sample space must equal exactly 1."
      },
      {
        id: 9,
        question: "In the continuous case, the integral of the pdf must equal:",
        options: {
          A: "1",
          B: "0",
          C: "∞",
          D: "0.5"
        },
        answer: "A",
        explanation: "The total area under the probability density curve must equal 1, representing absolute certainty that the variable falls somewhere in the domain."
      },
      {
        id: 10,
        question: "P(x,y) represents:",
        options: {
          A: "Joint probability",
          B: "Conditional probability",
          C: "Marginal probability",
          D: "Prior probability"
        },
        answer: "A",
        explanation: "P(X=x and Y=y) represents the joint probability of both events occurring simultaneously."
      },
      {
        id: 11,
        question: "P(x|y) represents:",
        options: {
          A: "Conditional probability",
          B: "Joint probability",
          C: "Prior probability",
          D: "Marginal probability"
        },
        answer: "A",
        explanation: "P(x|y) denotes the conditional probability of X occurring given that event Y has already occurred."
      },
      {
        id: 12,
        question: "The relationship between joint and conditional probability is:",
        options: {
          A: "P(x,y)=P(x|y)P(y)",
          B: "P(x,y)=P(x)+P(y)",
          C: "P(x,y)=P(x)-P(y)",
          D: "P(x,y)=P(x)/P(y)"
        },
        answer: "A",
        explanation: "The definition of conditional probability dictates that P(x,y) = P(x|y) * P(y) (often called the Product Rule)."
      },
      {
        id: 13,
        question: "Two variables are independent if:",
        options: {
          A: "P(x,y)=P(x)P(y)",
          B: "P(x,y)=P(x)+P(y)",
          C: "P(x,y)=P(x)-P(y)",
          D: "P(x,y)=1"
        },
        answer: "A",
        explanation: "X and Y are independent if and only if their joint probability is the product of their individual marginal probabilities."
      },
      {
        id: 14,
        question: "If X and Y are independent, then:",
        options: {
          A: "P(x|y)=P(x)",
          B: "P(x|y)=P(y)",
          C: "P(x|y)=1",
          D: "P(x|y)=0"
        },
        answer: "A",
        explanation: "If variables are independent, knowing Y tells us nothing about X; therefore, P(x|y) is simply P(x)."
      },
      {
        id: 15,
        question: "Marginalization is used to:",
        options: {
          A: "Eliminate variables",
          B: "Add variables",
          C: "Normalize distributions",
          D: "Compute actions"
        },
        answer: "A",
        explanation: "Marginalization (or the sum-out rule) removes variables from a joint distribution by summing/integrating over all of their possible values."
      },
      {
        id: 16,
        question: "The Law of Total Probability is used to:",
        options: {
          A: "Compute probabilities over all cases",
          B: "Compute sensor noise",
          C: "Remove uncertainty",
          D: "Define independence"
        },
        answer: "A",
        explanation: "The Law of Total Probability calculates the marginal probability of an event by summing the joint probabilities over all possible conditions."
      },
      {
        id: 17,
        question: "Bayes Formula is mainly used to compute:",
        options: {
          A: "Posterior probability",
          B: "Motion probability",
          C: "Sensor noise",
          D: "State transition"
        },
        answer: "A",
        explanation: "Bayes Formula computes the posterior probability of a state given a prior belief and a new measurement likelihood."
      },
      {
        id: 18,
        question: "Bayes Rule combines:",
        options: {
          A: "Prior and likelihood",
          B: "Motion and control",
          C: "Sensors and motors",
          D: "Maps and landmarks"
        },
        answer: "A",
        explanation: "Bayes Rule updates a prior belief by multiplying it by the likelihood of the new measurement (and normalizing)."
      },
      {
        id: 19,
        question: "In Bayes Rule, P(x) is called:",
        options: {
          A: "Prior probability",
          B: "Posterior probability",
          C: "Likelihood",
          D: "Evidence"
        },
        answer: "A",
        explanation: "P(x) represents the prior probability of state x before incorporating the latest measurement."
      },
      {
        id: 20,
        question: "In Bayes Rule, P(z|x) is called:",
        options: {
          A: "Likelihood",
          B: "Prior",
          C: "Posterior",
          D: "Marginal"
        },
        answer: "A",
        explanation: "P(z|x) represents the likelihood of observing measurement z given that the system is in state x."
      },
      {
        id: 21,
        question: "The denominator in Bayes Rule is often called:",
        options: {
          A: "Evidence",
          B: "Likelihood",
          C: "Prior",
          D: "State"
        },
        answer: "A",
        explanation: "The denominator P(z) is the marginal probability of measurement z, commonly referred to as the evidence or normalization term."
      },
      {
        id: 22,
        question: "Why is normalization needed?",
        options: {
          A: "To make probabilities sum to one",
          B: "To remove noise",
          C: "To increase certainty",
          D: "To reduce dimensions"
        },
        answer: "A",
        explanation: "Since the denominator behaves as a constant scaling factor, we normalize the updated values to guarantee they sum to 1."
      },
      {
        id: 23,
        question: "P(open|z) is an example of:",
        options: {
          A: "Diagnostic reasoning",
          B: "Causal reasoning",
          C: "Marginal reasoning",
          D: "Independent reasoning"
        },
        answer: "A",
        explanation: "Estimating the state ('open') given sensor measurements ('z') is diagnostic reasoning."
      },
      {
        id: 24,
        question: "P(z|open) is an example of:",
        options: {
          A: "Causal reasoning",
          B: "Diagnostic reasoning",
          C: "Conditional independence",
          D: "Marginalization"
        },
        answer: "A",
        explanation: "Predicting sensor data ('z') given a known system state ('open') is causal reasoning."
      },
      {
        id: 25,
        question: "Why is causal knowledge often preferred?",
        options: {
          A: "Easier to obtain",
          B: "More accurate always",
          C: "Requires no data",
          D: "Eliminates uncertainty"
        },
        answer: "A",
        explanation: "It is much easier to model how a sensor behaves given a known state (causal) than to map sensor readings back to states directly (diagnostic)."
      },
      {
        id: 26,
        question: "In the door example, P(z=open|open)=",
        options: {
          A: "0.6",
          B: "0.3",
          C: "0.5",
          D: "0.2"
        },
        answer: "A",
        explanation: "In Sebastian Thrun's classic door sensing model, a sensor has a 60% (0.6) chance of correctly detecting an open door as open."
      },
      {
        id: 27,
        question: "In the same example, P(z=open|closed)=",
        options: {
          A: "0.2",
          B: "0.8",
          C: "0.5",
          D: "0.6"
        },
        answer: "A",
        explanation: "In Thrun's model, there is a 20% (0.2) chance that the sensor incorrectly detects a closed door as open (false positive)."
      }
    ]
  },
  "7": {
    id: "7",
    titleEn: "Lecture 7: Bayes Filters Foundations",
    titleAr: "المحاضرة 7: أساسيات مرشحات بايز",
    descEn: "Covers Bayes Rule, diagnostic and causal reasoning, Markov assumption, state transitions (prediction step), measurement updates (correction step), and the classic door-sensing example.",
    descAr: "تغطي قاعدة بايز، الاستدلال السببي والتشخيصي، فرضية ماركوف، التنبؤ (نموذج الحركة)، التصحيح (نموذج الحساس)، ومثال استشعار الباب الكلاسيكي.",
    questions: [
      {
        id: 1,
        question: "What is the main purpose of a Bayes Filter?",
        options: {
          A: "Estimate the system state",
          B: "Build an environment map",
          C: "Control robot motion",
          D: "Reduce sensor noise"
        },
        answer: "A",
        explanation: "The primary purpose of a Bayes Filter is to recursively estimate the state of a dynamic system (like a robot) from noisy observations and controls."
      },
      {
        id: 2,
        question: "Bayes Rule is mainly used to compute:",
        options: {
          A: "Posterior probabilities",
          B: "Robot velocity",
          C: "Sensor accuracy",
          D: "Control commands"
        },
        answer: "A",
        explanation: "Bayes Rule computes the posterior probability of a hypothesis (state) given prior beliefs and new evidence (sensor measurements)."
      },
      {
        id: 3,
        question: "Which probability is considered diagnostic reasoning?",
        options: {
          A: "P(open|z)",
          B: "P(z|open)",
          C: "P(x|u)",
          D: "P(u|x)"
        },
        answer: "A",
        explanation: "Diagnostic reasoning infers the cause (e.g. door is open) given the symptom/effect (e.g. measurement z). Hence, it is represented as P(state|measurement)."
      },
      {
        id: 4,
        question: "Which probability is considered causal reasoning?",
        options: {
          A: "P(open|z)",
          B: "P(z|open)",
          C: "P(x|z)",
          D: "P(z|u)"
        },
        answer: "B",
        explanation: "Causal reasoning predicts the effect (e.g. measurement z) given the cause (e.g. door is open). It is represented as P(measurement|state)."
      },
      {
        id: 5,
        question: "Why is causal knowledge often preferred?",
        options: {
          A: "Easier to obtain",
          B: "More accurate always",
          C: "Requires less data",
          D: "Ignores uncertainty"
        },
        answer: "A",
        explanation: "Causal knowledge (e.g., how a sensor behaves given a known state) is much easier to model or obtain experimentally than diagnostic knowledge."
      },
      {
        id: 6,
        question: "In the door example, the first measurement indicates:",
        options: {
          A: "Door detected open",
          B: "Door detected closed",
          C: "Door moved",
          D: "Door locked"
        },
        answer: "A",
        explanation: "In the classic door sensing example, the first measurement z1 indicates that the sensor detected the door as open."
      },
      {
        id: 7,
        question: "What happens when a second observation is received?",
        options: {
          A: "Evidence is combined",
          B: "Motion is ignored",
          C: "State is fixed",
          D: "Probability disappears"
        },
        answer: "A",
        explanation: "Bayesian updating allows us to combine the evidence of multiple observations sequentially, multiplying their independent likelihoods to update the state belief."
      },
      {
        id: 8,
        question: "Recursive Bayesian Updating allows us to:",
        options: {
          A: "Incorporate new observations",
          B: "Eliminate uncertainty",
          C: "Avoid measurements",
          D: "Ignore actions"
        },
        answer: "A",
        explanation: "Recursive updating integrates new observations over time to continually refine the state estimate without needing to re-process the entire measurement history."
      },
      {
        id: 9,
        question: "The Markov Assumption states that:",
        options: {
          A: "Current observation depends only on state",
          B: "Observations are always identical",
          C: "Motion has no uncertainty",
          D: "Sensors are perfect"
        },
        answer: "A",
        explanation: "The Markov Assumption states that the current state is a sufficient statistic: future states and observations depend only on the current state, not on the past history."
      },
      {
        id: 10,
        question: "Under the Markov Assumption, zn is independent of previous observations if:",
        options: {
          A: "State x is known",
          B: "Control u is known",
          C: "Map is known",
          D: "Noise is zero"
        },
        answer: "A",
        explanation: "If the state x is known, the measurement zn is conditionally independent of all historical states, measurements, and controls."
      },
      {
        id: 11,
        question: "Actions generally:",
        options: {
          A: "Increase uncertainty",
          B: "Remove uncertainty",
          C: "Fix the state",
          D: "Improve sensors"
        },
        answer: "A",
        explanation: "Because physical actions are always noisy (slippage, wind, bumps), taking an action without sensing generally increases the entropy/uncertainty of the belief."
      },
      {
        id: 12,
        question: "Measurements generally:",
        options: {
          A: "Reduce uncertainty",
          B: "Increase uncertainty",
          C: "Change the state",
          D: "Replace actions"
        },
        answer: "A",
        explanation: "Gathering sensor measurements extracts information from the environment, which generally reduces the uncertainty (entropy) of our state estimate."
      },
      {
        id: 13,
        question: "Which of the following is an action?",
        options: {
          A: "Robot moves forward",
          B: "Robot measures distance",
          C: "Robot detects a door",
          D: "Robot receives sonar data"
        },
        answer: "A",
        explanation: "Moving forward is an action (control input u_t) that changes the actual physical state of the robot."
      },
      {
        id: 14,
        question: "The Action Model is represented by:",
        options: {
          A: "P(x|u,x')",
          B: "P(z|x)",
          C: "P(x|z)",
          D: "P(u|z)"
        },
        answer: "A",
        explanation: "The action model represents the state transition probability P(x_t | u_t, x_{t-1}), describing the probability of moving from state x' to x using control u."
      },
      {
        id: 15,
        question: "The Sensor Model is represented by:",
        options: {
          A: "P(x|u,x')",
          B: "P(z|x)",
          C: "P(u|x)",
          D: "P(x|z)"
        },
        answer: "B",
        explanation: "The sensor model (or measurement model) is represented by P(z_t | x_t), defining the likelihood of observing measurement z given state x."
      },
      {
        id: 16,
        question: "The Action Model describes:",
        options: {
          A: "State transition probability",
          B: "Sensor accuracy",
          C: "Map uncertainty",
          D: "Observation likelihood"
        },
        answer: "A",
        explanation: "The action model defines the state transition probability, modeling the kinematics and dynamics of the robot."
      },
      {
        id: 17,
        question: "The Sensor Model describes:",
        options: {
          A: "Observation likelihood",
          B: "State transition",
          C: "Motion uncertainty",
          D: "Control commands"
        },
        answer: "A",
        explanation: "The sensor model describes the likelihood of obtaining specific observations given a system state."
      },
      {
        id: 18,
        question: "In the \"close door\" example, the action succeeds:",
        options: {
          A: "90% of the time",
          B: "80% of the time",
          C: "60% of the time",
          D: "50% of the time"
        },
        answer: "A",
        explanation: "In standard Bayes filter introductory examples, the control action ('pushing the door closed') succeeds with a probability of 0.9 (90%)."
      },
      {
        id: 19,
        question: "The posterior probability is also called:",
        options: {
          A: "Belief",
          B: "Control",
          C: "State",
          D: "Motion"
        },
        answer: "A",
        explanation: "Belief (bel) represents the internal posterior probability distribution over state variables conditioned on all historical measurements and controls."
      },
      {
        id: 20,
        question: "A Bayes Filter requires:",
        options: {
          A: "Sensor model",
          B: "Action model",
          C: "Prior belief",
          D: "All of the above"
        },
        answer: "D",
        explanation: "To execute a Bayes Filter, you must define the prior belief distribution, the state transition model, and the sensor measurement model."
      },
      {
        id: 21,
        question: "The Prediction Step mainly uses:",
        options: {
          A: "Action model",
          B: "Sensor model",
          C: "Measurement data",
          D: "Landmark data"
        },
        answer: "A",
        explanation: "The Prediction step (total probability theorem integration) uses the action/motion model to update the state belief."
      },
      {
        id: 22,
        question: "The Correction Step mainly uses:",
        options: {
          A: "Sensor model",
          B: "Motion model",
          C: "Action history",
          D: "Control inputs"
        },
        answer: "A",
        explanation: "The Correction step (Bayes rule update) uses the sensor/measurement model to refine the state belief based on real-world measurements."
      },
      {
        id: 23,
        question: "Another name for the Action Model is:",
        options: {
          A: "Motion model",
          B: "Observation model",
          C: "Sensor model",
          D: "Landmark model"
        },
        answer: "A",
        explanation: "In robotics, the action model is commonly called the motion model or state transition model."
      },
      {
        id: 24,
        question: "Another name for the Sensor Model is:",
        options: {
          A: "Observation model",
          B: "Motion model",
          C: "Control model",
          D: "Transition model"
        },
        answer: "A",
        explanation: "The sensor model is frequently referred to as the observation model or measurement model."
      },
      {
        id: 25,
        question: "Which step is performed first in Bayes Filtering?",
        options: {
          A: "Prediction",
          B: "Correction",
          C: "Mapping",
          D: "Planning"
        },
        answer: "A",
        explanation: "An iteration of the Bayes Filter starts with the Prediction step (motion update), followed by the Correction step (measurement update)."
      },
      {
        id: 26,
        question: "Which step follows Prediction?",
        options: {
          A: "Correction",
          B: "Localization",
          C: "Mapping",
          D: "Sampling"
        },
        answer: "A",
        explanation: "Once prediction updates the state belief based on action commands, the correction step incorporates sensor observations to adjust the belief."
      },
      {
        id: 27,
        question: "In the robot localization example, the initial belief is:",
        options: {
          A: "Uniform distribution",
          B: "Gaussian distribution",
          C: "Single hypothesis",
          D: "Zero probability"
        },
        answer: "A",
        explanation: "If the robot starts with zero knowledge of its position (global localization), its initial belief is represented as a uniform distribution over the map."
      },
      {
        id: 28,
        question: "A uniform belief represents:",
        options: {
          A: "Maximum uncertainty",
          B: "Maximum certainty",
          C: "Perfect localization",
          D: "Perfect sensing"
        },
        answer: "A",
        explanation: "A uniform distribution assigns equal probability to all possible states, representing maximum uncertainty (entropy)."
      },
      {
        id: 29,
        question: "After observing a door, the belief:",
        options: {
          A: "Concentrates near doors",
          B: "Becomes uniform",
          C: "Disappears completely",
          D: "Becomes deterministic"
        },
        answer: "A",
        explanation: "Sensing a door increases the likelihood that the robot is at states containing doors, so the probability distribution spikes/concentrates at those locations."
      },
      {
        id: 30,
        question: "Multiple peaks in the belief distribution represent:",
        options: {
          A: "Multiple hypotheses",
          B: "Multiple sensors",
          C: "Multiple actions",
          D: "Multiple robots"
        },
        answer: "A",
        explanation: "A multi-modal distribution (multiple peaks) indicates that the robot has multiple distinct hypotheses about its location (e.g. 'I could be in front of door A or door B')."
      },
      {
        id: 31,
        question: "Why do non-door locations still have nonzero probability?",
        options: {
          A: "Sensor uncertainty exists",
          B: "Motion is perfect",
          C: "Map is incomplete",
          D: "State is fixed"
        },
        answer: "A",
        explanation: "Based on physical sensors being imperfect, false alarms are possible, retaining a small residual probability for other locations."
      },
      {
        id: 32,
        question: "After robot motion, the belief is:",
        options: {
          A: "Shifted and spread",
          B: "Fixed and unchanged",
          C: "Removed completely",
          D: "Reduced to one point"
        },
        answer: "A",
        explanation: "Motion shifts the mean of the belief distribution (reflecting robot displacement) and spreads it out (reflecting the noise and uncertainty added by motion)."
      },
      {
        id: 33,
        question: "In the Prediction Equation, the term P(xt|ut,xt-1) represents:",
        options: {
          A: "Motion model",
          B: "Sensor model",
          C: "Observation model",
          D: "Measurement model"
        },
        answer: "A",
        explanation: "This conditional probability term defines the likelihood of transitioning to state x_t from state x_{t-1} using control u_t, which is the motion model."
      },
      {
        id: 34,
        question: "In the Correction Equation, the term P(zt|xt) represents:",
        options: {
          A: "Sensor model",
          B: "Motion model",
          C: "Action model",
          D: "State model"
        },
        answer: "A",
        explanation: "This conditional probability defines the likelihood of observing measurement z_t given state x_t, which is the sensor model."
      },
      {
        id: 35,
        question: "The normalization constant η is used to:",
        options: {
          A: "Make probabilities sum to one",
          B: "Increase certainty",
          C: "Reduce measurements",
          D: "Remove noise"
        },
        answer: "A",
        explanation: "In Bayes Rule, η (eta) scales the numerator values so that the sum of the probabilities over all possible states equals exactly 1.0."
      },
      {
        id: 36,
        question: "In the door example after the first observation, the belief that the door is open becomes:",
        options: {
          A: "0.75",
          B: "0.50",
          C: "0.25",
          D: "0.95"
        },
        answer: "A",
        explanation: "Calculated as: P(open|z) = [P(z|open)*P(open)] / [P(z|open)*P(open) + P(z|closed)*P(closed)] = [0.6*0.5] / [0.6*0.5 + 0.2*0.5] = 0.3/0.4 = 0.75."
      },
      {
        id: 37,
        question: "After the second action and observation, the belief that the door is open becomes approximately:",
        options: {
          A: "0.983",
          B: "0.750",
          C: "0.600",
          D: "0.500"
        },
        answer: "A",
        explanation: "Following prediction and correction updates in the sequential model, the probability rises to approximately 0.983 due to cumulative sensory confirmation."
      },
      {
        id: 38,
        question: "Which statement is TRUE about Bayes Filters?",
        options: {
          A: "They combine actions and observations",
          B: "They ignore uncertainty",
          C: "They require perfect sensors",
          D: "They use only measurements"
        },
        answer: "A",
        explanation: "Bayes Filters integrate both control actions (motion predictions) and sensor observations (measurements updates) to form a robust state estimate."
      },
      {
        id: 39,
        question: "Which algorithms are implementations of Bayes Filters?",
        options: {
          A: "Kalman Filter and Particle Filter",
          B: "A* and Dijkstra",
          C: "DFS and BFS",
          D: "RRT and PRM"
        },
        answer: "A",
        explanation: "Kalman Filters (parametric representations) and Particle/Histogram Filters (non-parametric representations) are direct implementations of the Bayes Filter algorithm."
      },
      {
        id: 40,
        question: "The main idea of Bayes Filtering is:",
        options: {
          A: "Update belief recursively",
          B: "Build maps recursively",
          C: "Control robots recursively",
          D: "Reduce state dimensions"
        },
        answer: "A",
        explanation: "The core philosophy is updating the state belief recursively over time using sequential streams of actions and measurements."
      }
    ]
  },
  "8": {
    id: "8",
    titleEn: "Lecture 8: Robot Localization & Histogram Filters",
    titleAr: "المحاضرة 8: تحديد الموضع ومرشحات الهستوغرام",
    descEn: "Covers localization objectives, Bayes filters, observability and symmetry, proprioceptive vs exteroceptive sensors, and Histogram Filters (grid-based non-parametric filters).",
    descAr: "تغطي أهداف تحديد الموضع، مرشح بايز، قابلية الرصد والتماثل، الحساسات الذاتية والخارجية، ومرشح الهستوغرام.",
    questions: [
      {
        id: 1,
        question: "What is the main objective of robot localization?",
        options: {
          A: "Estimating the robot pose",
          B: "Building a complete map",
          C: "Controlling wheel motion",
          D: "Reducing sensor noise"
        },
        answer: "A",
        explanation: "Robot localization aims to estimate the position and orientation (pose) of the robot relative to a known map."
      },
      {
        id: 2,
        question: "The robot pose consists of:",
        options: {
          A: "Position and orientation",
          B: "Position and velocity",
          C: "Velocity and heading",
          D: "Distance and bearing"
        },
        answer: "A",
        explanation: "The pose of a robot represents its spatial location (position coordinates) and its heading (orientation) in the environment."
      },
      {
        id: 3,
        question: "Bayes Filter is considered:",
        options: {
          A: "Recursive algorithm",
          B: "Deterministic algorithm",
          C: "Mapping algorithm",
          D: "Planning algorithm"
        },
        answer: "A",
        explanation: "The Bayes Filter is a recursive algorithm, meaning it calculates the current belief using the belief from the previous time step and new inputs."
      },
      {
        id: 4,
        question: "Bayes Filter updates belief using:",
        options: {
          A: "Motion and measurement",
          B: "Motion and mapping",
          C: "Sensors and planning",
          D: "Mapping and control"
        },
        answer: "A",
        explanation: "The belief is updated recursively through a prediction step (motion model) and a correction step (measurement/sensor model)."
      },
      {
        id: 5,
        question: "Which information is required to compute the new belief?",
        options: {
          A: "Previous belief and map",
          B: "Previous belief and control",
          C: "Control and measurement",
          D: "Previous belief, control, and measurement"
        },
        answer: "D",
        explanation: "Computing the new belief requires the previous belief state, the control input u_t (action/motion), and the measurement z_t (sensor reading)."
      },
      {
        id: 6,
        question: "Why is the Bayes Filter not practical directly?",
        options: {
          A: "It requires many computations",
          B: "It ignores uncertainty",
          C: "It assumes no noise",
          D: "It uses no sensors"
        },
        answer: "A",
        explanation: "Calculating the full probability distribution over continuous state spaces is computationally intractable, requiring integrals over infinite dimensions."
      },
      {
        id: 7,
        question: "Which of the following is a Gaussian Filter?",
        options: {
          A: "Histogram Filter",
          B: "Particle Filter",
          C: "Extended Kalman Filter",
          D: "Markov Localization"
        },
        answer: "C",
        explanation: "The Extended Kalman Filter (EKF) is a parametric Gaussian filter. Histogram and Particle filters are non-parametric filters."
      },
      {
        id: 8,
        question: "Which of the following is a Non-Parametric Filter?",
        options: {
          A: "EKF",
          B: "UKF",
          C: "EIF",
          D: "Histogram Filter"
        },
        answer: "D",
        explanation: "A Histogram Filter is a non-parametric filter because it decomposes the state space into discrete bins/cells without assuming a parametric function shape (like a Gaussian)."
      },
      {
        id: 9,
        question: "Observability refers to:",
        options: {
          A: "Ability to estimate pose",
          B: "Ability to build maps",
          C: "Ability to avoid obstacles",
          D: "Ability to move faster"
        },
        answer: "A",
        explanation: "Observability measures whether the internal state (robot pose) can be uniquely determined/estimated from external sensor measurements."
      },
      {
        id: 10,
        question: "A system is not observable when:",
        options: {
          A: "Sensors provide insufficient information",
          B: "The robot moves slowly",
          C: "The map is unknown",
          D: "The control is noisy"
        },
        answer: "A",
        explanation: "If the sensor measurements do not provide enough distinct constraints to resolve the state variables, the state is unobservable."
      },
      {
        id: 11,
        question: "In the observability example, the robot measures:",
        options: {
          A: "Landmark distance only",
          B: "Wheel velocity only",
          C: "Camera images only",
          D: "Battery voltage only"
        },
        answer: "A",
        explanation: "In the lecture's example on observability, the robot measures only the distance (range) to a landmark."
      },
      {
        id: 12,
        question: "Why can two different paths satisfy the same measurements?",
        options: {
          A: "Radial symmetry exists",
          B: "Sensors are perfect",
          C: "Motion is deterministic",
          D: "Landmarks are moving"
        },
        answer: "A",
        explanation: "Since measuring distance only gives a circle of possible locations around a landmark, radial symmetry can create identical distance signatures for different paths."
      },
      {
        id: 13,
        question: "In a symmetrical environment, localization may become:",
        options: {
          A: "Ambiguous",
          B: "Exact",
          C: "Deterministic",
          D: "Noise free"
        },
        answer: "A",
        explanation: "Identical structures or symmetrical landmark configurations make it impossible to distinguish between different candidate positions, leading to ambiguity."
      },
      {
        id: 14,
        question: "A suitable robot motion can help:",
        options: {
          A: "Reduce ambiguity",
          B: "Remove sensors",
          C: "Build maps faster",
          D: "Increase wheel speed"
        },
        answer: "A",
        explanation: "Active motion can break symmetry and allow exteroceptive sensors to gather unique measurements, reducing pose ambiguity."
      },
      {
        id: 15,
        question: "Measuring distances to three non-collinear landmarks can often:",
        options: {
          A: "Improve observability",
          B: "Remove odometry",
          C: "Eliminate motion",
          D: "Ignore measurements"
        },
        answer: "A",
        explanation: "Trilateration (measuring range to three non-collinear points in 2D) provides a unique intersection point, making the system fully observable."
      },
      {
        id: 16,
        question: "Proprioceptive sensors are mainly used in:",
        options: {
          A: "Motion model",
          B: "Measurement model",
          C: "Mapping process",
          D: "Planning process"
        },
        answer: "A",
        explanation: "Proprioceptive sensors (like wheel encoders, gyroscopes, IMUs) measure internal states/actions, which feed into the motion prediction model."
      },
      {
        id: 17,
        question: "Which of the following is a proprioceptive sensor?",
        options: {
          A: "Encoder",
          B: "Laser scanner",
          C: "Sonar sensor",
          D: "Camera sensor"
        },
        answer: "A",
        explanation: "Wheel encoders are proprioceptive because they monitor the internal state of the robot's wheels (rotations)."
      },
      {
        id: 18,
        question: "The motion model predicts:",
        options: {
          A: "Future robot pose",
          B: "Sensor measurements",
          C: "Map features",
          D: "Landmark locations"
        },
        answer: "A",
        explanation: "The motion model uses control inputs or odometry to project the robot's pose forward in time."
      },
      {
        id: 19,
        question: "Due to noise, the future pose is represented by:",
        options: {
          A: "Probability distribution",
          B: "Single value",
          C: "Fixed coordinate",
          D: "Exact measurement"
        },
        answer: "A",
        explanation: "Noisy wheel slippage or bumps mean the future pose cannot be predicted with 100% certainty; hence it is modeled as a probability distribution."
      },
      {
        id: 20,
        question: "Different wheel diameters are an example of:",
        options: {
          A: "Systematic noise",
          B: "Measurement noise",
          C: "Random mapping",
          D: "Landmark error"
        },
        answer: "A",
        explanation: "Wheel diameter mismatch is a systematic error (odometry bias) because it accumulates predictably in a specific direction over time."
      },
      {
        id: 21,
        question: "Hitting a bump is an example of:",
        options: {
          A: "Random noise source",
          B: "Deterministic motion",
          C: "Landmark error",
          D: "Sensor calibration"
        },
        answer: "A",
        explanation: "Hitting a bump represents non-systematic/random noise because it is unpredictable and varies randomly in timing and severity."
      },
      {
        id: 22,
        question: "Using only odometry usually causes:",
        options: {
          A: "Error accumulation",
          B: "Exact localization",
          C: "Perfect tracking",
          D: "Zero uncertainty"
        },
        answer: "A",
        explanation: "Odometry has no external references, meaning dead-reckoning errors accumulate unboundedly over time."
      },
      {
        id: 23,
        question: "Exteroceptive sensors are mainly used in:",
        options: {
          A: "Measurement model",
          B: "Motion model",
          C: "Path planning",
          D: "Control design"
        },
        answer: "A",
        explanation: "Exteroceptive sensors (like LiDAR, cameras, sonars) observe the external environment, providing readings that match against the measurement model."
      },
      {
        id: 24,
        question: "Which sensor is considered exteroceptive?",
        options: {
          A: "Laser scanner",
          B: "Wheel encoder",
          C: "Gyroscope",
          D: "Motor controller"
        },
        answer: "A",
        explanation: "A laser scanner is exteroceptive because it measures distance to external objects in the environment."
      },
      {
        id: 25,
        question: "The measurement model predicts:",
        options: {
          A: "Expected sensor reading",
          B: "Future robot motion",
          C: "Wheel rotation",
          D: "Motor commands"
        },
        answer: "A",
        explanation: "The measurement model determines the probability of getting a specific sensor reading given a hypothesized robot pose."
      },
      {
        id: 26,
        question: "Which is a common Range Finder?",
        options: {
          A: "Sonar sensor",
          B: "Wheel encoder",
          C: "Gyroscope sensor",
          D: "Motor driver"
        },
        answer: "A",
        explanation: "Sonar sensors measure range by sending acoustic pulses and timing their echo, making them common range finders."
      },
      {
        id: 27,
        question: "Landmark measurements typically provide:",
        options: {
          A: "Distance or bearing",
          B: "Wheel velocity",
          C: "Motor torque",
          D: "Battery level"
        },
        answer: "A",
        explanation: "Sensors observe landmarks to obtain range (distance) or bearing (angle relative to heading)."
      },
      {
        id: 28,
        question: "Markov Localization is based on:",
        options: {
          A: "Bayes Filter",
          B: "Particle Swarm",
          C: "A* Search",
          D: "Fuzzy Logic"
        },
        answer: "A",
        explanation: "Markov Localization is a direct application of the recursive Bayes filter for estimating the robot's position in a known static map."
      },
      {
        id: 29,
        question: "Histogram Filter represents belief using:",
        options: {
          A: "Grid cells",
          B: "Jacobians",
          C: "Landmarks",
          D: "Matrices only"
        },
        answer: "A",
        explanation: "The Histogram Filter partitions the continuous state space into a discrete set of grid cells (bins)."
      },
      {
        id: 30,
        question: "In Histogram Filters, the environment is divided into:",
        options: {
          A: "Discrete cells",
          B: "Motion commands",
          C: "Landmark groups",
          D: "Sensor regions"
        },
        answer: "A",
        explanation: "The space is discretized into discrete grid cells, with each cell representing a potential location."
      },
      {
        id: 31,
        question: "In a Histogram Filter, each cell stores:",
        options: {
          A: "State probability",
          B: "Wheel velocity",
          C: "Sensor value",
          D: "Robot heading"
        },
        answer: "A",
        explanation: "Each cell maintains a single numerical probability value, representing the belief that the robot is inside that specific grid region."
      },
      {
        id: 32,
        question: "Prediction in Histogram Filters mainly uses:",
        options: {
          A: "Motion model",
          B: "Measurement model",
          C: "Landmark map",
          D: "Sensor fusion"
        },
        answer: "A",
        explanation: "Prediction propagates cell probabilities using the motion model and control commands."
      },
      {
        id: 33,
        question: "Correction in Histogram Filters mainly uses:",
        options: {
          A: "Measurement model",
          B: "Motion model",
          C: "Control model",
          D: "Planning model"
        },
        answer: "A",
        explanation: "Correction updates cell probabilities by multiplying them with the likelihood given by the measurement model."
      },
      {
        id: 34,
        question: "The accuracy of Non-Parametric Filters depends on:",
        options: {
          A: "Available computation",
          B: "Wheel diameter",
          C: "Map size only",
          D: "Battery capacity"
        },
        answer: "A",
        explanation: "Unlike parametric filters, non-parametric filters can achieve arbitrary accuracy simply by increasing resolution (e.g. using more cells or particles), which requires more computing power."
      },
      {
        id: 35,
        question: "Which statement about Histogram Filters is TRUE?",
        options: {
          A: "Belief is represented by cells",
          B: "Belief is represented by particles",
          C: "Belief is always Gaussian",
          D: "Belief uses Jacobians"
        },
        answer: "A",
        explanation: "Histogram filters model the probability distribution as a discrete histogram across equal-sized grid cells."
      },
      {
        id: 36,
        question: "What is the main difference between Histogram Filter and Particle Filter?",
        options: {
          A: "Grid cells vs particles",
          B: "Motion vs measurement",
          C: "Sensors vs controls",
          D: "Mapping vs localization"
        },
        answer: "A",
        explanation: "A Histogram filter partitions space into a static grid of cells, while a Particle Filter represents probability mass using dynamic sample points (particles)."
      },
      {
        id: 37,
        question: "Which localization method directly applies Bayes Filter on a grid?",
        options: {
          A: "Histogram Filter",
          B: "Particle Filter",
          C: "Extended Kalman Filter",
          D: "Unscented Kalman Filter"
        },
        answer: "A",
        explanation: "The Histogram filter is a grid-based localization algorithm that applies the Bayes filter update equations directly to grid cells."
      },
      {
        id: 38,
        question: "Which statement about observability is correct?",
        options: {
          A: "Good measurements improve localization",
          B: "More motion always reduces accuracy",
          C: "Symmetry guarantees observability",
          D: "Odometry removes uncertainty"
        },
        answer: "A",
        explanation: "Having distinct sensor measurements directly improves the ability to estimate (observe) the pose accurately."
      },
      {
        id: 39,
        question: "Why can localization fail in a symmetric environment?",
        options: {
          A: "Multiple poses fit measurements",
          B: "Sensors stop working",
          C: "Motion becomes impossible",
          D: "Landmarks disappear"
        },
        answer: "A",
        explanation: "Because a symmetric layout generates identical sensor signatures at different locations, the robot cannot distinguish which location is correct."
      },
      {
        id: 40,
        question: "Which topic is most strongly associated with Lecture 8?",
        options: {
          A: "Histogram Filter",
          B: "Jacobian Matrix",
          C: "Importance Sampling",
          D: "Resampling Wheel"
        },
        answer: "A",
        explanation: "Lecture 8 focuses on the foundations of Localization and introduces Histogram Filters as a grid-based discretization technique. Jacobians are from Lecture 10, while sampling/resampling are from Lecture 9."
      }
    ]
  },
  "9": {
    id: "9",
    titleEn: "Lecture 9: Particle Filters & Monte Carlo Localization",
    titleAr: "المحاضرة 9: مرشحات الجسيمات والتحديد الموضعي بطريقة مونت كارلو",
    descEn: "Covers non-parametric filters, particle representation, survival of the fittest, prediction and correction steps, importance sampling, resampling, and Monte Carlo Localization (MCL).",
    descAr: "تغطي المرشحات غير المعلمية، تمثيل الجسيمات، البقاء للأصلح، التنبؤ والتصحيح، أخذ العينات على أساس الأهمية، إعادة أخذ العينات، والتحديد الموضعي بطريقة مونت كارلو (MCL).",
    questions: [
      {
        id: 1,
        question: "What is the main objective of robot localization?",
        options: {
          A: "Estimating the robot pose",
          B: "Building a complete map",
          C: "Improving sensor accuracy",
          D: "Controlling wheel velocity"
        },
        answer: "A",
        explanation: "Robot localization is the process of estimating the position and orientation (pose) of the robot relative to a known map."
      },
      {
        id: 2,
        question: "The robot pose consists of:",
        options: {
          A: "Position and velocity",
          B: "Position and orientation",
          C: "Velocity and acceleration",
          D: "Orientation and speed"
        },
        answer: "B",
        explanation: "A robot's pose in a 2D space is typically represented by its coordinates (x, y) for position and angle θ for orientation."
      },
      {
        id: 3,
        question: "Particle Filter belongs to which category?",
        options: {
          A: "Gaussian Filters",
          B: "Linear Filters",
          C: "Non-Parametric Filters",
          D: "Deterministic Filters"
        },
        answer: "C",
        explanation: "Particle Filters are non-parametric because they represent probability distributions using a set of discrete samples (particles) rather than fixed mathematical parameters (like mean and covariance)."
      },
      {
        id: 4,
        question: "Particle Filters are especially useful for:",
        options: {
          A: "Linear Gaussian systems",
          B: "Nonlinear non-Gaussian systems",
          C: "Static deterministic systems",
          D: "Noise-free environments"
        },
        answer: "B",
        explanation: "Unlike Kalman Filters, Particle Filters do not assume linear dynamics or Gaussian noise, making them ideal for nonlinear systems with non-Gaussian noise."
      },
      {
        id: 5,
        question: "In a Particle Filter, belief is represented by:",
        options: {
          A: "A covariance matrix",
          B: "A Gaussian function",
          C: "A set of particles",
          D: "A single state value"
        },
        answer: "C",
        explanation: "Belief is represented as a set of particles, where each particle is a hypothesis about the actual state of the robot."
      },
      {
        id: 6,
        question: "Each particle represents:",
        options: {
          A: "A sensor reading",
          B: "A map feature",
          C: "A state hypothesis",
          D: "A control command"
        },
        answer: "C",
        explanation: "Each particle represents a concrete hypothesis of what the robot's current state (pose) might be."
      },
      {
        id: 7,
        question: "The term \"survival of the fittest\" means:",
        options: {
          A: "Faster particles survive",
          B: "Heavier particles survive",
          C: "Better particles survive",
          D: "Newer particles survive"
        },
        answer: "C",
        explanation: "Particles that are highly consistent with the sensor measurements (higher weights) are more likely to be selected during the resampling stage, meaning the 'fitter' hypotheses survive."
      },
      {
        id: 8,
        question: "Which step uses the Motion Model?",
        options: {
          A: "Prediction",
          B: "Correction",
          C: "Resampling",
          D: "Initialization"
        },
        answer: "A",
        explanation: "The prediction step applies the motion model to each particle to project its state forward in time based on the control commands/odometry."
      },
      {
        id: 9,
        question: "During Prediction, particle positions are:",
        options: {
          A: "Deleted completely",
          B: "Updated by motion",
          C: "Replaced randomly",
          D: "Fixed permanently"
        },
        answer: "B",
        explanation: "Each particle is moved individually according to the motion model and control commands, plus some added random noise to simulate uncertainty."
      },
      {
        id: 10,
        question: "During Prediction, particle weights are:",
        options: {
          A: "Increased equally",
          B: "Set to zero",
          C: "Kept unchanged",
          D: "Randomly updated"
        },
        answer: "C",
        explanation: "The prediction step only changes the state positions of the particles; the importance weights remain unchanged until sensor measurements are applied."
      },
      {
        id: 11,
        question: "Which step uses sensor measurements?",
        options: {
          A: "Prediction",
          B: "Initialization",
          C: "Correction",
          D: "Sampling"
        },
        answer: "C",
        explanation: "The Correction step (measurement update) processes sensor data to evaluate the consistency of each particle hypothesis."
      },
      {
        id: 12,
        question: "During Correction, particle weights are updated using:",
        options: {
          A: "Motion Model",
          B: "Measurement Model",
          C: "Map Resolution",
          D: "Velocity Model"
        },
        answer: "B",
        explanation: "The measurement model evaluates the likelihood of receiving the actual sensor reading given each particle state, which directly determines the updated weight."
      },
      {
        id: 13,
        question: "During Correction, particle positions are:",
        options: {
          A: "Moved randomly",
          B: "Updated by sensors",
          C: "Left unchanged",
          D: "Removed completely"
        },
        answer: "C",
        explanation: "In the standard correction step, only the importance weights are updated based on sensor data. The positions/states of the particles remain unchanged until resampling."
      },
      {
        id: 14,
        question: "The weight of a particle indicates:",
        options: {
          A: "Its sensor size",
          B: "Its likelihood",
          C: "Its velocity",
          D: "Its orientation"
        },
        answer: "B",
        explanation: "The particle's weight represents its importance factor, indicating the likelihood that the robot is at that particle's state given the measurements."
      },
      {
        id: 15,
        question: "Particles with higher weights are:",
        options: {
          A: "Less probable",
          B: "More probable",
          C: "More noisy",
          D: "Less accurate"
        },
        answer: "B",
        explanation: "Higher weight means high consistency with sensor measurements, meaning that state hypothesis is more probable."
      },
      {
        id: 16,
        question: "Resampling is mainly performed to:",
        options: {
          A: "Generate better particles",
          B: "Increase map size",
          C: "Reduce sensor noise",
          D: "Improve robot speed"
        },
        answer: "A",
        explanation: "Resampling replaces highly improbable particles with copies of more probable ones, focusing the sample set on regions of high likelihood."
      },
      {
        id: 17,
        question: "During Resampling, particles are selected according to:",
        options: {
          A: "Their position",
          B: "Their velocity",
          C: "Their weights",
          D: "Their age"
        },
        answer: "C",
        explanation: "Particles are drawn with replacement from the current set, where the probability of selecting any particle is proportional to its weight."
      },
      {
        id: 18,
        question: "After Resampling, particle weights are typically:",
        options: {
          A: "Reinitialized equally",
          B: "Doubled directly",
          C: "Set randomly",
          D: "Removed entirely"
        },
        answer: "A",
        explanation: "After resampling, all selected particles represent the new distribution equally, so their weights are reset to a uniform value (1/N)."
      },
      {
        id: 19,
        question: "A particle with a high weight is:",
        options: {
          A: "Less likely selected",
          B: "More likely selected",
          C: "Never duplicated",
          D: "Always removed"
        },
        answer: "B",
        explanation: "Since the selection probability is proportional to the weight, high-weight particles are frequently selected and duplicated."
      },
      {
        id: 20,
        question: "What may happen during Resampling?",
        options: {
          A: "Particles become fixed",
          B: "Particles are duplicated",
          C: "Sensors are updated",
          D: "Maps are rebuilt"
        },
        answer: "B",
        explanation: "High-weight particles are selected multiple times, leading to their duplication, while low-weight particles are discarded."
      },
      {
        id: 21,
        question: "Monte Carlo Localization refers to:",
        options: {
          A: "Robot mapping method",
          B: "Sensor calibration process",
          C: "Distribution resampling process",
          D: "Motion prediction process"
        },
        answer: "C",
        explanation: "Monte Carlo Localization (MCL) uses a particle filter (sampling and resampling a distribution over time) to estimate the robot's pose in a map."
      },
      {
        id: 22,
        question: "In MCL, the environment map is generally:",
        options: {
          A: "Unknown completely",
          B: "Known beforehand",
          C: "Learned online only",
          D: "Generated randomly"
        },
        answer: "B",
        explanation: "Localization algorithms assume that the environment map is already known and provided to the robot beforehand."
      },
      {
        id: 23,
        question: "Initially, particles are usually:",
        options: {
          A: "Identical states",
          B: "Randomly distributed",
          C: "Fixed at origin",
          D: "Clustered together"
        },
        answer: "B",
        explanation: "In global localization (where the robot starts with no pose information), particles are initialized uniformly/randomly across the entire map."
      },
      {
        id: 24,
        question: "The denser a region contains particles, the:",
        options: {
          A: "Lower its probability",
          B: "Higher its probability",
          C: "Higher its noise",
          D: "Lower its accuracy"
        },
        answer: "B",
        explanation: "The particle density in a state-space region represents the probability mass of that region."
      },
      {
        id: 25,
        question: "Particle Filters can represent:",
        options: {
          A: "Only Gaussian distributions",
          B: "Only linear systems",
          C: "Complex distributions",
          D: "Single-state estimates"
        },
        answer: "C",
        explanation: "Unlike Gaussian filters, particle filters can represent arbitrary multi-modal probability distributions (e.g., multiple distinct hypothesis clusters)."
      },
      {
        id: 26,
        question: "Which is an advantage of Particle Filters over EKF?",
        options: {
          A: "Simpler equations",
          B: "Lower memory usage",
          C: "Multiple hypotheses",
          D: "No measurements needed"
        },
        answer: "C",
        explanation: "Particle filters can represent multi-modal beliefs (multiple hypotheses), which allows them to track multiple possible positions when the robot is uncertain."
      },
      {
        id: 27,
        question: "Importance weights are computed from:",
        options: {
          A: "Motion commands",
          B: "Sensor consistency",
          C: "Map dimensions",
          D: "Particle count"
        },
        answer: "B",
        explanation: "Weights are calculated based on sensor consistency, which is how closely a particle's expected sensor reading matches the actual reading."
      },
      {
        id: 28,
        question: "Importance Sampling helps ensure that:",
        options: {
          A: "Good particles survive",
          B: "Motion is removed",
          C: "Maps stay constant",
          D: "Sensors stay linear"
        },
        answer: "A",
        explanation: "Importance sampling selects particles based on weight, ensuring that the fittest state hypotheses survive to the next generation."
      },
      {
        id: 29,
        question: "Which sequence correctly describes Particle Filter operation?",
        options: {
          A: "Resample → Predict → Correct",
          B: "Correct → Predict → Resample",
          C: "Predict → Correct → Resample",
          D: "Predict → Resample → Correct"
        },
        answer: "C",
        explanation: "A standard iteration consists of: 1. Predict (motion update), 2. Correct (measurement update/weighting), 3. Resample (importance selection)."
      },
      {
        id: 30,
        question: "As localization improves, particles tend to:",
        options: {
          A: "Spread uniformly",
          B: "Converge together",
          C: "Disappear gradually",
          D: "Move randomly"
        },
        answer: "B",
        explanation: "As the robot determines its position with high confidence, particles cluster tightly around the true robot pose."
      },
      {
        id: 31,
        question: "Which statement about Particle Filters is TRUE?",
        options: {
          A: "They require Gaussian beliefs",
          B: "They use Jacobian matrices",
          C: "They estimate using samples",
          D: "They assume linear systems"
        },
        answer: "C",
        explanation: "Particle filters are sample-based estimators that represent the belief by a collection of random state samples."
      },
      {
        id: 32,
        question: "The main purpose of Resampling is to:",
        options: {
          A: "Focus particles on likely states",
          B: "Increase robot speed",
          C: "Reduce map complexity",
          D: "Remove measurements"
        },
        answer: "A",
        explanation: "Resampling directs the particle set's computational focus to states that have high probability, eliminating highly unlikely particles."
      },
      {
        id: 33,
        question: "Compared to EKF, Particle Filters are better at handling:",
        options: {
          A: "Linear models only",
          B: "Small covariance values",
          C: "Non-Gaussian beliefs",
          D: "Deterministic systems"
        },
        answer: "C",
        explanation: "Particle filters are highly robust in representing complex, multi-modal, non-Gaussian probability distributions."
      },
      {
        id: 34,
        question: "The probability of a particle after sensing is determined by:",
        options: {
          A: "Motion uncertainty",
          B: "Measurement likelihood",
          C: "Map resolution",
          D: "Robot velocity"
        },
        answer: "B",
        explanation: "Sensing updates importance weights based on the measurement model likelihood function."
      },
      {
        id: 35,
        question: "Which Particle Filter step directly uses real sensor readings?",
        options: {
          A: "Prediction",
          B: "Initialization",
          C: "Correction",
          D: "Resampling"
        },
        answer: "C",
        explanation: "The correction step evaluates particle weights by comparing expected observations (from map) with the actual real-world sensor readings."
      }
    ]
  },
  "10": {
    id: "10",
    titleEn: "Lecture 10: Localization & Kalman Filters",
    titleAr: "المحاضرة 10: التحديد الموضعي ومرشح كالمان",
    descEn: "Covers the Bayes Filter, motion and measurement models, Gaussian/Parametric models, Kalman Filter (KF), and Extended Kalman Filter (EKF).",
    descAr: "تغطي مرشح بايز، نماذج الحركة والقياس، التوزيعات الغوسية، مرشح كالمان (KF)، ومرشح كالمان الممتد (EKF).",
    questions: [
      {
        id: 1,
        question: "What is the primary purpose of Localization?",
        options: {
          A: "Estimating the robot's state",
          B: "Controlling the robot's motion",
          C: "Building the environment map",
          D: "Processing sensor readings"
        },
        answer: "A",
        explanation: "Localization is the process of estimating the robot's position and orientation (pose/state) relative to a known map."
      },
      {
        id: 2,
        question: "In Bayes Filtering, the belief represents:",
        options: {
          A: "The current control signal",
          B: "The actual robot position",
          C: "A probability over states",
          D: "The latest sensor output"
        },
        answer: "C",
        explanation: "Belief represents the robot's internal knowledge about its state, modeled as a probability distribution over the state space."
      },
      {
        id: 3,
        question: "Which information is needed to update the belief at time t?",
        options: {
          A: "Previous belief and map",
          B: "Previous belief and control",
          C: "Control and measurement",
          D: "Previous belief, control, and measurement"
        },
        answer: "D",
        explanation: "Under the Markov assumption, the belief at time t is updated recursively using the previous belief at t-1, the control input u_t, and the measurement z_t."
      },
      {
        id: 4,
        question: "The Motion Model is mainly used to:",
        options: {
          A: "Predict the next state",
          B: "Process the latest measurement",
          C: "Calculate sensor uncertainty",
          D: "Building the environment map"
        },
        answer: "A",
        explanation: "The motion model (state transition probability) predicts the new state of the robot given the previous state and the control command."
      },
      {
        id: 5,
        question: "The Measurement Model is used to:",
        options: {
          A: "Predict future motion",
          B: "Relate states to observations",
          C: "Estimate control commands",
          D: "Compute map features"
        },
        answer: "B",
        explanation: "The measurement model (observation probability) models the likelihood of receiving a sensor reading given the robot's state."
      },
      {
        id: 6,
        question: "Why is the Bayes Filter often computationally expensive?",
        options: {
          A: "It ignores uncertainty values",
          B: "It stores all measurements",
          C: "It considers many states",
          D: "It requires map updates"
        },
        answer: "C",
        explanation: "In continuous or high-dimensional state spaces, calculating the integrals or sums over all possible states in the Bayes filter is extremely demanding."
      },
      {
        id: 7,
        question: "Which filter belongs to the Gaussian Filters family?",
        options: {
          A: "Histogram Filter",
          B: "Particle Filter",
          C: "Occupancy Filter",
          D: "Extended Kalman Filter"
        },
        answer: "D",
        explanation: "The Extended Kalman Filter (EKF) is a Gaussian filter that models beliefs as single multivariate Gaussian distributions."
      },
      {
        id: 8,
        question: "Which filter belongs to the Non-Parametric Filters family?",
        options: {
          A: "Extended Kalman Filter",
          B: "Unscented Kalman Filter",
          C: "Extended Information Filter",
          D: "Particle Filter"
        },
        answer: "D",
        explanation: "Non-parametric filters do not make strong assumptions about the shape of the probability distribution. The Particle Filter represents beliefs with random samples (particles)."
      },
      {
        id: 9,
        question: "Observability refers to:",
        options: {
          A: "Sensor operating range",
          B: "Ability to estimate state",
          C: "Robot movement accuracy",
          D: "Map representation quality"
        },
        answer: "B",
        explanation: "Observability is a measure of how well internal states of a system can be inferred from knowledge of its external outputs (sensor measurements)."
      },
      {
        id: 10,
        question: "Kalman Filters assume which type of distribution?",
        options: {
          A: "Uniform Distribution",
          B: "Exponential Distribution",
          C: "Gaussian Distribution",
          D: "Binary Distribution"
        },
        answer: "C",
        explanation: "Kalman Filters assume that all state variables, noise distributions, and beliefs are modeled as Gaussians."
      },
      {
        id: 11,
        question: "A Gaussian distribution is characterized by:",
        options: {
          A: "Position and velocity",
          B: "Mean and covariance",
          C: "Control and measurement",
          D: "State and observation"
        },
        answer: "B",
        explanation: "A multivariate Gaussian distribution is uniquely defined by its mean vector (center of the distribution) and covariance matrix (uncertainty/correlations)."
      },
      {
        id: 12,
        question: "In a Gaussian distribution, μ denotes:",
        options: {
          A: "Mean value",
          B: "Variance value",
          C: "Noise level",
          D: "State estimate"
        },
        answer: "A",
        explanation: "The symbol μ (mu) represents the mean or expected value of the distribution, which serves as the best estimate of the state."
      },
      {
        id: 13,
        question: "In a Gaussian distribution, σ denotes:",
        options: {
          A: "Mean estimate",
          B: "State vector",
          C: "Standard deviation",
          D: "Sensor accuracy"
        },
        answer: "C",
        explanation: "The symbol σ (sigma) denotes the standard deviation, representing the spread or uncertainty of the distribution."
      },
      {
        id: 14,
        question: "In Kalman Filtering, Σ represents:",
        options: {
          A: "Observation model",
          B: "State estimate",
          C: "Control input",
          D: "Uncertainty measure"
        },
        answer: "D",
        explanation: "The uppercase Sigma (Σ) represents the covariance matrix, which measures the uncertainty of the state variables and correlations between them."
      },
      {
        id: 15,
        question: "A Gaussian remains Gaussian after:",
        options: {
          A: "Random measurements",
          B: "Linear transformations",
          C: "Sensor corrections",
          D: "State predictions"
        },
        answer: "B",
        explanation: "Linear combinations or linear transformations of Gaussian random variables always result in another Gaussian distribution."
      },
      {
        id: 16,
        question: "The two main stages of Kalman Filtering are:",
        options: {
          A: "Mapping and planning",
          B: "Sensing and motion",
          C: "Prediction and correction",
          D: "Detection and tracking"
        },
        answer: "C",
        explanation: "Kalman Filtering operates recursively in two steps: Prediction (using the motion model to estimate the state) and Correction (using sensor measurements to refine the estimate)."
      },
      {
        id: 17,
        question: "During Prediction, the filter mainly uses:",
        options: {
          A: "Motion information",
          B: "Sensor readings",
          C: "Map features",
          D: "Observation data"
        },
        answer: "A",
        explanation: "The Prediction step uses the control commands/odometry (motion info) to shift the Gaussian belief forward in time."
      },
      {
        id: 18,
        question: "During Correction, the filter mainly uses:",
        options: {
          A: "Motion commands",
          B: "Previous beliefs",
          C: "Sensor measurements",
          D: "State transitions"
        },
        answer: "C",
        explanation: "The Correction (or Update) step uses the latest sensor measurements to adjust the predicted belief."
      },
      {
        id: 19,
        question: "The Correction step combines:",
        options: {
          A: "Map and sensors",
          B: "Prediction and measurement",
          C: "State and controls",
          D: "Motion and mapping"
        },
        answer: "B",
        explanation: "The correction step calculates the Kalman gain to blend the predicted state with the new sensor measurement."
      },
      {
        id: 20,
        question: "Kalman Filters are optimal for:",
        options: {
          A: "Linear Gaussian systems",
          B: "Linear deterministic systems",
          C: "Nonlinear Gaussian systems",
          D: "Nonlinear dynamic systems"
        },
        answer: "A",
        explanation: "The standard Kalman Filter is proven to be the optimal estimator if the system dynamics and measurement equations are linear, and the noise is Gaussian."
      },
      {
        id: 21,
        question: "Why is the standard KF limited in robotics?",
        options: {
          A: "It ignores controls",
          B: "It ignores sensors",
          C: "Most systems are nonlinear",
          D: "Most maps are unknown"
        },
        answer: "C",
        explanation: "Most actual robot motion systems (e.g., differential drive) and sensor models (e.g., range-bearing) are highly nonlinear, making standard KF unsuitable."
      },
      {
        id: 22,
        question: "Applying a nonlinear function to a Gaussian often produces:",
        options: {
          A: "Another Gaussian",
          B: "A uniform distribution",
          C: "A binary distribution",
          D: "A non-Gaussian shape"
        },
        answer: "D",
        explanation: "When a Gaussian distribution is passed through a nonlinear function, the resulting probability distribution is warped and no longer has a Gaussian shape."
      },
      {
        id: 23,
        question: "The main idea of EKF is to:",
        options: {
          A: "Use particle sampling",
          B: "Remove sensor noise",
          C: "Approximate nonlinear models",
          D: "Estimate multiple hypotheses"
        },
        answer: "C",
        explanation: "The Extended Kalman Filter (EKF) linearizes the nonlinear dynamics locally, allowing the filter to maintain a Gaussian representation."
      },
      {
        id: 24,
        question: "EKF linearization is based on:",
        options: {
          A: "Bayes Rule",
          B: "Fourier Analysis",
          C: "Matrix Inversion",
          D: "Taylor Expansion"
        },
        answer: "D",
        explanation: "The EKF linearizes nonlinear functions using a first-order Taylor series expansion around the current mean."
      },
      {
        id: 25,
        question: "EKF uses which matrix for linearization?",
        options: {
          A: "Rotation Matrix",
          B: "Jacobian Matrix",
          C: "Covariance Matrix",
          D: "Transition Matrix"
        },
        answer: "B",
        explanation: "The Jacobian Matrix is a matrix of partial derivatives representing the local slope of the nonlinear functions."
      },
      {
        id: 26,
        question: "The Jacobian Matrix represents:",
        options: {
          A: "Local linear behavior",
          B: "Global state estimate",
          C: "Measurement uncertainty",
          D: "Motion covariance"
        },
        answer: "A",
        explanation: "The Jacobian approximates the local linear slope of a multi-variable function at a specific point."
      },
      {
        id: 27,
        question: "Jacobians are computed during:",
        options: {
          A: "Initialization only",
          B: "Prediction only",
          C: "Correction only",
          D: "Prediction and correction"
        },
        answer: "D",
        explanation: "Because the robot state changes, Jacobians must be re-calculated at every time step during both prediction (motion model Jacobian) and correction (measurement model Jacobian)."
      },
      {
        id: 28,
        question: "The main difference between KF and EKF is:",
        options: {
          A: "EKF uses particles",
          B: "EKF ignores covariance",
          C: "EKF handles nonlinearity",
          D: "EKF removes uncertainty"
        },
        answer: "C",
        explanation: "The EKF handles nonlinear motion and measurement equations by linearizing them, whereas standard KF requires them to be strictly linear."
      },
      {
        id: 29,
        question: "In KF and EKF, μt represents:",
        options: {
          A: "Sensor reading",
          B: "State estimate",
          C: "Motion command",
          D: "Covariance value"
        },
        answer: "B",
        explanation: "The vector μ_t represents the mean vector, which is the estimated state of the robot at time t."
      },
      {
        id: 30,
        question: "In KF and EKF, Σt represents:",
        options: {
          A: "State uncertainty",
          B: "Observation value",
          C: "Motion estimate",
          D: "Measurement vector"
        },
        answer: "A",
        explanation: "The covariance matrix Σ_t represents the state uncertainty at time t."
      },
      {
        id: 31,
        question: "Which statement about EKF is correct?",
        options: {
          A: "It removes all errors",
          B: "It is exact for nonlinear systems",
          C: "It uses local linearization",
          D: "It avoids Gaussian assumptions"
        },
        answer: "C",
        explanation: "The EKF is an approximation that uses local first-order linearization to handle nonlinear functions."
      },
      {
        id: 32,
        question: "A limitation of KF and EKF is that they:",
        options: {
          A: "Require map knowledge",
          B: "Use only one Gaussian",
          C: "Ignore measurements",
          D: "Need particle samples"
        },
        answer: "B",
        explanation: "Because KF and EKF use a single Gaussian distribution, they are unimodal and cannot represent multiple hypotheses (e.g., if the robot is completely lost and could be in two different places)."
      }
    ]
  },
  "11": {
    id: "11",
    titleEn: "Lecture 11: Occupancy Grid Mapping",
    titleAr: "المحاضرة 11: خرائط الشبكة المشغولة",
    descEn: "Covers mapping with known poses, occupancy grids, cell independence, Binary Bayes Filter, log-odds, and sonar sensor models.",
    descAr: "تغطي بناء الخرائط بوضعيات معروفة، شبكات الإشغال، استقلالية الخلايا، مرشح بايز الثنائي، والنسب اللوغاريتمية، ونماذج السونار.",
    questions: [
      {
        id: 1,
        question: "The primary goal of mapping is to estimate:",
        options: {
          A: "Robot velocity",
          B: "Sensor accuracy",
          C: "Environment map",
          D: "Battery level"
        },
        answer: "C",
        explanation: "Mapping is the process of generating a spatial representation of the robot's environment based on noisy sensor data. Therefore, the primary goal is to estimate the environment map."
      },
      {
        id: 2,
        question: "Mapping with known poses assumes that:",
        options: {
          A: "The map is known",
          B: "Robot poses are known",
          C: "Sensors are disabled",
          D: "Obstacles are moving"
        },
        answer: "B",
        explanation: "In mapping with known poses, we assume the robot's trajectory (locations over time) is already known, which simplifies the map construction process."
      },
      {
        id: 3,
        question: "In occupancy grids, the environment is divided into:",
        options: {
          A: "Regions",
          B: "Graphs",
          C: "Cells",
          D: "Nodes"
        },
        answer: "C",
        explanation: "Occupancy grid mapping discretizes the continuous environment into a regular grid of small, equal-sized cells."
      },
      {
        id: 4,
        question: "Each grid cell is modeled as a:",
        options: {
          A: "Continuous variable",
          B: "Binary random variable",
          C: "Integer variable",
          D: "Vector"
        },
        answer: "B",
        explanation: "Each cell is modeled as a binary random variable indicating whether it is occupied (1) or free (0)."
      },
      {
        id: 5,
        question: "A cell with no information has occupancy probability:",
        options: {
          A: "0",
          B: "0.25",
          C: "0.5",
          D: "1"
        },
        answer: "C",
        explanation: "Without any measurement information, a cell is equally likely to be occupied or free, which corresponds to an initial probability of p = 0.5."
      },
      {
        id: 6,
        question: "The occupancy probability of a certainly occupied cell is:",
        options: {
          A: "0",
          B: "0.5",
          C: "1",
          D: "−1"
        },
        answer: "C",
        explanation: "A probability of 1 indicates absolute certainty that the cell is occupied."
      },
      {
        id: 7,
        question: "Occupancy grid maps are:",
        options: {
          A: "Parametric",
          B: "Non-parametric",
          C: "Dynamic",
          D: "Deterministic"
        },
        answer: "B",
        explanation: "Occupancy grids are non-parametric because they do not represent obstacles using mathematical shapes (like polygons or lines); they just store individual cell states."
      },
      {
        id: 8,
        question: "A major disadvantage of occupancy grids is:",
        options: {
          A: "Low accuracy",
          B: "High memory consumption",
          C: "Sensor dependence",
          D: "Slow localization"
        },
        answer: "B",
        explanation: "Since the map maintains a grid of cells for the entire environment, it requires a lot of memory, especially in large, detailed, or 3D environments."
      },
      {
        id: 9,
        question: "Assumption 1 states that a cell is:",
        options: {
          A: "Partially occupied",
          B: "Dynamic",
          C: "Free or occupied",
          D: "Unknown"
        },
        answer: "C",
        explanation: "Assumption 1 states that the environment is binary: each cell is either completely free (0) or completely occupied (1)."
      },
      {
        id: 10,
        question: "Assumption 2 states that cells are:",
        options: {
          A: "Correlated",
          B: "Independent",
          C: "Dynamic",
          D: "Identical"
        },
        answer: "B",
        explanation: "Assumption 2 states that the occupancy state of each cell is conditionally independent of all other cells to simplify joint map probability calculation."
      },
      {
        id: 11,
        question: "The map probability distribution is computed as the:",
        options: {
          A: "Difference of probabilities",
          B: "Product of cell probabilities",
          C: "Average of probabilities",
          D: "Maximum probability"
        },
        answer: "B",
        explanation: "Due to the independence assumption, the joint probability of the entire map is computed as the product of the individual grid cell probabilities."
      },
      {
        id: 12,
        question: "Which filter is used in occupancy mapping?",
        options: {
          A: "Kalman Filter",
          B: "Particle Filter",
          C: "Binary Bayes Filter",
          D: "Median Filter"
        },
        answer: "C",
        explanation: "The Binary Bayes Filter is used to estimate the static, binary state (occupied/free) of each cell over time."
      },
      {
        id: 13,
        question: "Measurements typically introduce:",
        options: {
          A: "Independence",
          B: "Correlations",
          C: "Noise removal",
          D: "Localization"
        },
        answer: "B",
        explanation: "A sensor beam passes through multiple cells, which logically correlates their states. Ignoring this correlation is a simplifying assumption made for computation."
      },
      {
        id: 14,
        question: "The Binary Bayes Filter assumes the environment is:",
        options: {
          A: "Static",
          B: "Dynamic",
          C: "Unknown",
          D: "Periodic"
        },
        answer: "A",
        explanation: "The standard binary Bayes filter assumes the state is constant over time, which means the environment is assumed to be static."
      },
      {
        id: 15,
        question: "Why is the inverse sensor model used?",
        options: {
          A: "Faster computation",
          B: "Easier localization",
          C: "Forward model is impossible for one cell",
          D: "Less memory"
        },
        answer: "C",
        explanation: "The forward sensor model predicts a measurement given the map. But a single cell cannot predict a measurement because the measurement depends on many cells. The inverse model specifies cell occupancy given a measurement."
      },
      {
        id: 16,
        question: "Occupancy Grid Mapping was introduced by:",
        options: {
          A: "Bayes and Kalman",
          B: "Moravec and Elfes",
          C: "Thrun and Fox",
          D: "Dijkstra and Hart"
        },
        answer: "B",
        explanation: "Hans Moravec and Alberto Elfes introduced occupancy grid mapping in the mid-1980s for sonar-equipped mobile robots."
      },
      {
        id: 17,
        question: "Occupancy Grid Mapping was originally designed for:",
        options: {
          A: "Cameras",
          B: "GPS",
          C: "Sonars",
          D: "IMU"
        },
        answer: "C",
        explanation: "It was originally designed for wide-beam sonar sensors, which have high angular uncertainty."
      },
      {
        id: 18,
        question: "The occupancy update rule is:",
        options: {
          A: "Iterative",
          B: "Recursive",
          C: "Linear",
          D: "Deterministic"
        },
        answer: "B",
        explanation: "The occupancy update rule is recursive, meaning the current cell probability is updated using the previous probability and the new measurement."
      },
      {
        id: 19,
        question: "Log-odds is defined as:",
        options: {
          A: "Probability ratio",
          B: "Logarithm of odds ratio",
          C: "Inverse probability",
          D: "Probability sum"
        },
        answer: "B",
        explanation: "Log-odds of p is log(p / (1 - p)), which is the natural logarithm of the odds ratio."
      },
      {
        id: 20,
        question: "Log-odds representation converts:",
        options: {
          A: "Products into sums",
          B: "Sums into products",
          C: "Probabilities into distances",
          D: "Distances into probabilities"
        },
        answer: "A",
        explanation: "Taking the logarithm converts multiplication in the Bayes update formula into simple addition, which prevents numerical underflow and speeds up computation."
      },
      {
        id: 21,
        question: "In log-odds notation, the prior value for p = 0.5 is:",
        options: {
          A: "1",
          B: "−1",
          C: "0",
          D: "0.5"
        },
        answer: "C",
        explanation: "log(0.5 / (1 - 0.5)) = log(0.5 / 0.5) = log(1) = 0. A prior log-odds value of 0 represents an unknown state."
      },
      {
        id: 22,
        question: "A positive log-odds value indicates:",
        options: {
          A: "Free space",
          B: "Occupied cell",
          C: "Unknown state",
          D: "Sensor error"
        },
        answer: "B",
        explanation: "A positive log-odds value corresponds to an occupancy probability greater than 0.5, indicating an occupied cell."
      },
      {
        id: 23,
        question: "A negative log-odds value indicates:",
        options: {
          A: "Occupied cell",
          B: "Free cell",
          C: "Sensor failure",
          D: "Unknown state"
        },
        answer: "B",
        explanation: "A negative log-odds value corresponds to an occupancy probability less than 0.5, indicating a free cell."
      },
      {
        id: 24,
        question: "In sonar mapping, cells before the measured obstacle are considered:",
        options: {
          A: "Occupied",
          B: "Unknown",
          C: "Free",
          D: "Dynamic"
        },
        answer: "C",
        explanation: "Since the sonar beam passed through these cells to hit an obstacle at range z, the space between the sensor and the obstacle is assumed to be free."
      },
      {
        id: 25,
        question: "In sonar mapping, the cell at measured range z is considered:",
        options: {
          A: "Free",
          B: "Occupied",
          C: "Unknown",
          D: "Dynamic"
        },
        answer: "B",
        explanation: "The bounce back of the sonar beam at distance z indicates the presence of a reflecting surface, meaning that cell is occupied."
      },
      {
        id: 26,
        question: "Cells beyond the detected obstacle are usually:",
        options: {
          A: "Occupied",
          B: "Free",
          C: "Unknown",
          D: "Dynamic"
        },
        answer: "C",
        explanation: "The sonar beam is blocked by the first obstacle, so we receive no information about the region behind it. These cells remain unknown."
      },
      {
        id: 27,
        question: "The occupancy update depends on:",
        options: {
          A: "Robot speed",
          B: "Measured distance and angle deviation",
          C: "Map size",
          D: "Battery level"
        },
        answer: "B",
        explanation: "The update is calculated based on how far the cell is from the sensor (range) and its angle relative to the center line of the sensor beam (optical axis)."
      },
      {
        id: 28,
        question: "The optical axis refers to:",
        options: {
          A: "Robot trajectory",
          B: "Sensor beam centerline",
          C: "Grid boundary",
          D: "Obstacle edge"
        },
        answer: "B",
        explanation: "The optical axis is the central line of the sensor beam where the signal strength and sensitivity are typically highest."
      },
      {
        id: 29,
        question: "The resulting occupancy map stores:",
        options: {
          A: "Distances only",
          B: "Occupancy probabilities",
          C: "Velocities",
          D: "Angles"
        },
        answer: "B",
        explanation: "The final map stores the posterior occupancy probabilities (or log-odds values) for each grid cell."
      },
      {
        id: 30,
        question: "The Maximum Likelihood Map is generated by:",
        options: {
          A: "Averaging probabilities",
          B: "Thresholding probabilities to 0 or 1",
          C: "Taking sensor values directly",
          D: "Applying localization"
        },
        answer: "B",
        explanation: "To get a binary map, we threshold the continuous probabilities: cells with probability >= 0.5 are set to occupied (1) and < 0.5 to free (0)."
      },
      {
        id: 31,
        question: "Occupancy Grid Mapping is also known as:",
        options: {
          A: "Localization with known map",
          B: "Mapping with known poses",
          C: "Simultaneous localization",
          D: "Landmark mapping"
        },
        answer: "B",
        explanation: "Occupancy Grid Mapping assumes the robot poses are known, hence it is known as 'mapping with known poses'."
      },
      {
        id: 32,
        question: "Which assumption is mainly made for computational feasibility?",
        options: {
          A: "Dynamic environment",
          B: "Cell independence",
          C: "Perfect sensors",
          D: "Known map"
        },
        answer: "B",
        explanation: "Assuming grid cells are mutually independent makes updates extremely fast since we can update each cell separately."
      },
      {
        id: 33,
        question: "A cell occupancy probability greater than 0.5 indicates:",
        options: {
          A: "Free space",
          B: "Occupied space",
          C: "Unknown space",
          D: "Robot position"
        },
        answer: "B",
        explanation: "A probability above 0.5 means it is more likely than not that there is an obstacle in that cell."
      },
      {
        id: 34,
        question: "A cell occupancy probability less than 0.5 indicates:",
        options: {
          A: "Occupied space",
          B: "Free space",
          C: "Unknown space",
          D: "Sensor failure"
        },
        answer: "B",
        explanation: "A probability below 0.5 means the cell is more likely to be free space."
      },
      {
        id: 35,
        question: "The occupancy grid representation is:",
        options: {
          A: "Continuous",
          B: "Discrete",
          C: "Hybrid",
          D: "Hierarchical"
        },
        answer: "B",
        explanation: "The continuous environment is represented as discrete grid cells, making the representation discrete."
      }
    ]
  }
};
