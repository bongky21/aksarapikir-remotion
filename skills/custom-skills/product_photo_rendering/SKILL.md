# Product photo rendering

## Lock the real product

- Describe the product from the reference photo before you generate anything: shape, label, cap, colors, and proportions.

- Carry that description into every prompt as unchangeable constraints. Forbid redesigning the product, its label, or its cap.

- Pass the locked description to `media.generate_image` as hard constraints, not as loose inspiration.

- Keep decorative elements as props around the product, never as part of its design. A rose beside the bottle is a prop. A rose printed on the bottle is a redesign.

## Stage a believable scene

- Make the product's nature obvious at a glance. A rose product needs visible roses. A spray shows mist only when the cap is off.

- Keep the physics logical. Never show spray with the cap on, liquid without a source, or motion the product cannot produce.

- Choose one clean background per render: a seamless studio backdrop, a simple surface, or one clear setting. Leave studio equipment, stands, and softboxes out of the frame.

- Include hands, people, or extra objects only when the user asked for them. Remove anything unrequested instead of asking the user to spot it.

## Check the render before sending

- Inspect the generated image before you show it. Compare it with the reference photo and the constraints above.

- Fix every defect with a new generation before presenting. Do not send a render you already know is wrong and ask the user to find the problem.

- Present one render at a time with one short note on what changed. Offer the next variation only after the user responds.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Ask for a straight-on reference photo when the only photo is angled or cropped. A clean reference prevents redesign drift.

- Render one concept per turn and keep the winner's constraints for the next round. Parallel concepts multiply corrections.

- Prefer editing the real photo when only the background must change. Save full generation for new scenes.