import type { Faq } from "@/lib/faqs/types";

const phone = "(713) 909-0034";

export const plumbingFaqs: Record<string, Faq[]> = {
  "entire-home-repipe": [
    {
      q: "Do I need to be home for the re-pipe?",
      a: "Someone should walk the fixtures with us and be reachable while the water is off. You do not have to watch every joint. Tell us about pets, the attic access, and which baths you use in the morning. If you leave, we need a way to reach you before we turn the water back on.",
    },
    {
      q: "How long does a whole-house re-pipe take?",
      a: "A one-story house with an attic route is often a few days once the material is on site. Two stories, or a plan that opens many walls, takes longer. We put the sequence in the estimate. We do not print a fake week count on this page, because the attic and the baths decide it.",
    },
    {
      q: "What happens to the drywall you open?",
      a: "It is repaired after the lines are tested. Texture and paint can follow, and they are easier to price once we know which walls opened. We do not close a wall the same hour we solder or crimp it. A wet joint has to show itself first.",
    },
    {
      q: "Is galvanized pipe a reason to re-pipe the whole house?",
      a: "Often, when the pressure is weak in several rooms or the pipe has already leaked more than once. One rusty aerator is not, by itself, a whole-house job. We look at how much of the supply is still that old galvanized, and we say what a patch would leave in the walls.",
    },
    {
      q: "Can the re-pipe wait until a kitchen or bath remodel?",
      a: "Yes, and that is sometimes the better order, because the wall is coming open for the room. If the line is already leaking, do not wait on a cabinet order. Stop the water and call " + phone + ". The remodel can follow after the house is dry.",
    },
    {
      q: "What if the water is still running when I call?",
      a: "Shut it off at the house valve if you can do that safely, and stay away from wet outlets. Call " + phone + ". We treat standing water as water damage restoration first. The re-pipe is how the supply gets replaced after the house is stable.",
    },
    {
      q: "Do you re-pipe apartments as well as houses?",
      a: "A house is the common call. A manager can call about a building the same way, and we will say whether the access and the stack are work we can take. We do not walk into an occupied unit without the person who can approve it.",
    },
    {
      q: "Who decides whether insurance pays for a burst supply line?",
      a: "Your insurer. A sudden break and a pipe that has been thinning for years are different facts, and the policy language is theirs. We can photograph the leak and the repair. We are not public adjusters. We do not tell you the claim will pay.",
    },
  ],
  "sewer-drain-line-replacement": [
    {
      q: "Do I need to be home while the line is replaced?",
      a: "Someone who knows the backups and can open the house should start the visit with us. On a yard trench you do not have to stand in the mud. Pets stay inside. If the floor inside has to open, we need a clear room and a way to reach you before we close it.",
    },
    {
      q: "How long does sewer line replacement take?",
      a: "A straightforward yard run is often a day or two once we know the route and the utilities are marked. A line under a slab, a driveway, or a deep connection takes longer. Rain delays an open trench. We schedule the dig after we have seen the line, not from a slogan.",
    },
    {
      q: "Will a new sewer line keep roots out forever?",
      a: "No. We replace the failed pipe and the open joints that were letting roots in. A live oak in Memorial or Bellaire can find another joint later. We will not tell you a yard is finished with roots because the pipe is new.",
    },
    {
      q: "What if only the city side is blocked?",
      a: "Then the house line may not be the repair. We say so when the backup is past the property connection. We replace the house drain we are hired to replace. We do not dig up a street main and call it your sewer.",
    },
    {
      q: "Can you replace a drain during a bathroom remodel?",
      a: "Yes. If the bath floor is already coming out, that opening can serve a drain that has to be corrected. The remodel price and the drain price stay separate. A kitchen sink that moves is the same idea, on the kitchen scope.",
    },
    {
      q: "What should I do if sewage is on the floor?",
      a: "Keep people and pets out of it, and do not run more water if the line is still backing up. Call " + phone + ". Cleaning and drying are water damage restoration. The new line is what keeps the next backup from using the same path.",
    },
    {
      q: "Do you work on townhomes and houses?",
      a: "Yes. A townhome may share a wall and a tighter yard, and an association may care about the trench even when it ignores interior pipe. We ask. A single-family lot in Katy or Alief is the more ordinary dig. The visit says which one you have.",
    },
    {
      q: "Does insurance pay to replace a sewer line?",
      a: "We cannot say. A sudden break and a line that has been belled for years are different, and your insurer decides. We photograph the backup and the failed pipe. We are not public adjusters. Our estimate is the construction price.",
    },
  ],
};
