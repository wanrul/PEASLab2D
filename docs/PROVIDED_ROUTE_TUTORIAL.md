# PEASLab2D — provided-route tutorial

## What changed

The system supplies the apartment coverage route. Learners no longer write coordinates, headings and distances for the whole apartment. A route is infrastructure, not an automatic answer: only learner-issued route actions move the robot, and required hardware must be installed.

## Seven steps

0. **Overview:** read the three cumulative tasks.
1. **Purpose:** choose Thorough or Speed. Task 1 always requires 100% patrol. From Task 2, the floor cleaning targets are 100% and at least 60%. The 40/20 minute labels are estimates, not measured deadlines.
2. **Environment:** approach each labelled location. Inspect the person you control using Third person. The observation panel tracks completion.
3. **Sensors:** click to install the information channels your rules need.
4. **Actuators:** click to install the hardware needed for the actions.
5. **Decision Logic:** fill the starter Behaviors. Add conditions, actions and execution priorities.
6. **Test & Debug:** run, pause, inspect the status and criterion feedback, then revise. End a formal run to record the result.

## System and learner responsibilities

**System:** preset coverage waypoints, collision-safe routing to a selected destination, automatic map/visit records, and simulated tagged-object recognition. This version does not connect to a live AI model or use AI grading. It does not automatically select hardware, stop for a cat, slow near a person, connect to charge, turn cleaning tools on, pick objects up or release them.

**Learner:** hardware; conditions and numerical thresholds; actions; behavior priorities; when to follow the route; and when to stop, slow, charge, disconnect and resume. Missing inputs are UNKNOWN and do not enter ELSE.

## Two route actions

- **FOLLOW PROVIDED ROUTE:** runs the supplied coverage route when called. Requires Floor Map Sensor, Distance Sensor, Wheel Drive and Body Rotation.
- **FOLLOW ROUTE TO SELECTED DESTINATION:** travels to the goal previously selected by the learner. Also requires Destination Sensor. Travelling does not automatically engage the dock connector or release an object.

## Small block example

Use an Animal response Behavior. Put `animal distance < your threshold` in IF and `STOP MOVEMENT this cycle` in DO. Give safety higher execution priority than Driving. When the condition becomes false, Driving may move again.

In Human response, a learner can put a slower speed in DO and normal speed in ELSE. Charging needs separate decisions for returning, physically connecting, charging sufficiently, disconnecting and resuming.

## How completion works

- Task 1: 100% reachable patrol plus observed animal, human and charging behaviors.
- Task 2: keep common behaviors; achieve the selected floor-cleaning target; mop all spills once; never vacuum liquid.
- Task 3: keep earlier requirements; deliver all required objects to the correct destinations.

After a Quick floor target is met, mandatory spills and sorting still apply. The coverage route may continue to allow these responsibilities to finish. A correct Quick run can therefore exceed 60% area coverage. Tools and pickup/release remain controlled by the learner.

Results show the requirement, observed data, status and what to review. A safety wait is distinct from an unavailable reading, empty battery or a blocked route.

## Local development entries

- `/`: ordinary study entry, no answers installed.
- `/?preview=logic`: empty starter Behaviors with navigation hardware selected.
- `/?preview=logic-answer`: editable Task 1 reference, with required navigation hardware. Localhost only; for development, not participant use.

The ordinary editor remains incomplete until the learner fills it in. The reference is one valid solution, not the only accepted program.

## Recorded demonstration

[Watch the 30-second developer walkthrough](demo/provided-route-walkthrough.webm). It shows hardware selection, starter Behaviors, the supplied reference example, a compressed run and missing-sensor feedback. The run is deliberately time-compressed; the clip is not evidence of real-time task duration.
