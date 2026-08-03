function sendToSlack(webhookUrl, message) {
  var options = {
    "method": "post",
    "contentType": "application/json",
    "payload": JSON.stringify({"text": message})
  };
  UrlFetchApp.fetch(webhookUrl, options);
}
function sendToDiscord(webhookUrl, message) {
  var options = {
    "method": "post",
    "contentType": "application/json",
    "payload": JSON.stringify({"content": message}),
    "muteHttpExceptions": true
  };
  var response = UrlFetchApp.fetch(webhookUrl, options);
  if (response.getResponseCode() === 429) {
    Utilities.sleep(3000);
    UrlFetchApp.fetch(webhookUrl, options);
  }
}
function changeYourBest() {
  var props = PropertiesService.getScriptProperties();

  var message = "NextPlay Coaching Candidate - Mike Winslow\n\n"
  + "🎯 MONDAY MORNING - LetssGOOOOOO!!! ⚡\n"
  + "Daily Reminders for my (future) NextPlay Student-Athletes\n\n"
  + "⏰ Be on Time ( = 15 minutes early)\n"
  + "It shows that you care and value other peoples time\n\n"
  + "🙌🏾 Positive attitude\n"
  + "Have an attitude of gratitude TODAY\n\n"
  + "🔥 High effort (Relentless effort in classroom & on field)\n"
  + "It requires zero athletic ability to give maximum effort\n\n"
  + "🛡️ Character Counts\n"
  + "Football players are the most visible group on any campus (high school, college, pro)\n"
  + "Did you have a friendly conversation with an administrator, janitor, cafeteria worker?\n"
  + "Did you make a positive impact on someone else's life today?\n\n"
  + "Change Your Best,\n"
  + "Coach Winslow";

    var testEmails = ["mike@coachwinslow.com", "mwinslow21@icloud.com", "winsolutions21@outlook.com", "Jeff@richiecontartesi.com"];

  sendToSlack(props.getProperty("NEXTPLAY_SLACK_WEBHOOK"), message);
  sendToDiscord(props.getProperty("NEXTPLAY_DISCORD_WEBHOOK"), message);

  for (var i = 0; i < testEmails.length; i++) {
  MailApp.sendEmail(testEmails[i], "Change Your Best - Monday Morning", message);
}
}

function academicReminders() {
  var props = PropertiesService.getScriptProperties();

  var slackMessage = "📚 Academic Reminders - SLANT\n"
  + "Fundamentals of Academic Success. Just like the game of football, you need to be in a proper stance to set yourself up for success in class.\n\n"
  + "*S.*  Sit Up Front.\n"
  + "Get to class early and sit in first two rows.\n\n"
  + "*L.*  Lean Forward.\n"
  + "Use good posture and sit upright in your chair\n\n"
  + "*A.*  Act Interested\n"
  + "It's a mindset. Make the most boring material in the world seem interesting, it will become interesting\n\n"
  + "*N.*  Nod Your Head\n"
  + "Acknowledge and provide non-verbal feedback to your teachers, coaches. Trust me, they are looking for non-verbal cues\n\n"
  + "*T.*  Track the Teacher\n"
  + "Eyes focused on the instructor at all times. Lock in even as they pace back and forth. They will notice!\n\n"
  + "🎯 SLANT in all of your meetings and classes. Discipline in the classroom is the same principle that wins on the field.\n\n"
  + "Change Your Best,\n"
  + "Coach Winslow";

  var discordMessage = "📚 Academic Reminders - SLANT\n"
  + "Fundamentals of Academic Success. Just like the game of football, you need to be in a proper stance to set yourself up for success. The classroom is not any different.\n\n"
  + "**S.**  Sit Up Front.\n"
  + "Get to class early and sit in first two rows\n\n"
  + "**L.**  Lean Forward.\n"
  + "Use good posture and sit upright in your chair.\n\n"
  + "**A.**  Act Interested\n"
  + "It's a mindset. Make the most boring material in the world seem interesting, it will become interesting.\n\n"
  + "**N.**  Nod Your Head\n"
  + "Acknowledge and provide non-verbal feedback to your teachers, coaches. Trust me, they are looking for your feedback in non-verbal cues.\n\n"
  + "**T.**  Track the Teacher\n"
  + "Eyes focused on the instructor at all times. Lock in even as they pace back and forth. They will notice!\n\n"
  + "🎯 SLANT in all of your meetings and classes. Discipline in the classroom is the same principle that wins on the field.\n\n"
  + "Change Your Best,\n"
  + "Coach Winslow";

  var emailHtml = "<p>📚 <b>Academic Reminders - SLANT</b></p>"
  + "<p>Fundamentals of Academic Success. Just like the game of football, you need to be in a proper stance to set yourself up for success. The classroom is not any different.</p>"
  + "<p><b style='font-size:120%'>S.</b>  Sit Up Front.<br>Get to class early and sit in first two rows</p>"
  + "<p><b style='font-size:120%'>L.</b>  Lean Forward.<br>Use good posture and sit upright in your chair.</p>"
  + "<p><b style='font-size:120%'>A.</b>  Act Interested<br>It's a mindset. Make the most boring material in the world seem interesting, will become interesting.</p>"
  + "<p><b style='font-size:120%'>N.</b>  Nod Your Head<br>Acknowledge and provide non-verbal feedback to your teachers, coaches. Trust me, they are looking for your feedback in non-verbal cues.</p>"
  + "<p><b style='font-size:120%'>T.</b>  Track the Teacher<br>Eyes focused on the instructor at all times. Lock in even as they pace back and forth. They will notice!</p>"
  + "<p>🎯 SLANT in all of your meetings and classes. Discipline in the classroom is the same principle that wins on the field.</p>"
  + "<p>Change Your Best,<br>Coach Winslow</p>";

  var recipientEmails = ["mike@coachwinslow.com", "mwinslow21@icloud.com", "winsolutions21@outlook.com", "Jeff@richiecontartesi.com"];

  sendToSlack(props.getProperty("NEXTPLAY_SLACK_WEBHOOK"), slackMessage);
  sendToDiscord(props.getProperty("NEXTPLAY_DISCORD_WEBHOOK"), discordMessage);

  for (var i = 0; i < recipientEmails.length; i++) {
    MailApp.sendEmail(recipientEmails[i], "Academic Reminders - SLANT", "Please view in HTML.", {htmlBody: emailHtml});
  }
}

function ncaaNews() {
  var props = PropertiesService.getScriptProperties();

  var slackMessage = "🏈 C3 DAILY NEWS: Coach Winslow Digest\n"
  + "Coach2Cloud | NCAA Football Recruiting & NIL\n\n"
  + "*1. BREAKING: Extra year granted to HS Class of 2022*\n"
  + "A Colorado federal judge ruled athletes who started in 2022-23 and just burned four years get a fifth.\n"
  + "*2. What it hits: the new 5-for-5 rule*\n"
  + "Athletes entering 2026-27 get five years over five years. Class of 2022 sued to be included and won.\n"
  + "*3. NCAA is appealing*\n"
  + "Expect a chaotic August portal window if large numbers regain a year.\n"
  + "*4. Separate Tennessee injunction same day*\n"
  + "Jalen Washington (Vanderbilt) and AJ Storr (Ole Miss) among those granted another year.\n"
  + "*5. Baker to Congress: pass the bill*\n"
  + "NCAA president says nationwide rules are impossible without federal intervention.\n"
  + "*6. Big Ten and SEC flip to SUPPORT the bill*\n"
  + "Friday night vote backs the Protect College Sports Act after new anti-circumvention language.\n"
  + "*7. The cap number jumps*\n"
  + "Athlete cap moves from $21.3M to $48.8M, folding in affiliated NIL deals.\n"
  + "*8. Bill mechanics to know*\n"
  + "Report NIL over $600. Agents register with a state, fees capped at 5%. One free transfer.\n"
  + "*9. Timing is the ballgame*\n"
  + "Sen. Schmitt expects a Senate floor vote this week.\n"
  + "*10. 2027 board: last five-stars committed*\n"
  + "WR Monshun Sales (Indiana) and RB David Gabriel Georges (Tennessee). Texas CB John Meredith III reclassifying to 2026.\n"
  + "*11. Calendar overhaul vote THIS MONTH*\n"
  + "Portal window moves to Monday after CFP quarterfinals. Final vote August, effective Jan 1, 2027.\n\n"
  + "📅 *RECRUITING CALENDAR*\n\n"
  + "Aug 1-31: DEAD PERIOD. No in-person contact.\n"
  + "Sept 1 - Nov 30: QUIET PERIOD with 33 evaluation days.\n"
  + "Dead does not mean dark. Calls, texts, email stay legal.\n"
  + "Confirm 2026-27 dates on ncaa.org before showing families.\n\n"
  + "Change Your Best,\n"
  + "Coach Winslow 🏈☁️";

  var discordMessage = "🏈 C3 DAILY NEWS: Coach Winslow Digest\n"
  + "Coach2Cloud | NCAA Football Recruiting & NIL\n\n"
  + "1. BREAKING: Extra year granted to HS Class of 2022\n"
  + "A Colorado federal judge ruled athletes who started in 2022-23 and just burned four years get a fifth.\n\n"
  + "2. What it hits: the new 5-for-5 rule\n"
  + "Athletes entering 2026-27 get five years over five years. Class of 2022 sued to be included and won.\n\n"
  + "3. NCAA is appealing\n"
  + "Expect a chaotic August portal window if large numbers regain a year.\n\n"
  + "4. Separate Tennessee injunction same day\n"
  + "Jalen Washington (Vanderbilt) and AJ Storr (Ole Miss) among those granted another year.\n\n"
  + "5. Baker to Congress: pass the bill\n"
  + "NCAA president says nationwide rules are impossible without federal intervention.\n\n"
  + "6. Big Ten and SEC flip to SUPPORT the bill\n"
  + "Friday night vote backs the Protect College Sports Act after new anti-circumvention language.\n\n"
  + "7. The cap number jumps\n"
  + "Athlete cap moves from $21.3M to $48.8M, folding in affiliated NIL deals.\n\n"
  + "8. Bill mechanics to know\n"
  + "Report NIL over $600. Agents register with a state, fees capped at 5%. One free transfer.\n\n"
  + "9. Timing is the ballgame\n"
  + "Sen. Schmitt expects a Senate floor vote this week.\n\n"
  + "10. 2027 board: last five-stars committed\n"
  + "WR Monshun Sales (Indiana) and RB David Gabriel Georges (Tennessee). Texas CB John Meredith III reclassifying to 2026.\n\n"
  + "11. Calendar overhaul vote THIS MONTH\n"
  + "Portal window moves to Monday after CFP quarterfinals. Final vote August, effective Jan 1, 2027.\n\n"
  + "📅 RECRUITING CALENDAR\n\n"
  + "Aug 1-31: DEAD PERIOD. No in-person contact.\n"
  + "Sept 1 - Nov 30: QUIET PERIOD with 33 evaluation days.\n"
  + "Dead does not mean dark. Calls, texts, email stay legal.\n"
  + "Confirm 2026-27 dates on ncaa.org before showing families.\n\n"
  + "Change Your Best,\n"
  + "Coach Winslow 🏈☁️";

  var emailHtml = "<p>🏈 <b>C3 DAILY NEWS: Coach Winslow Digest</b><br>Coach2Cloud | NCAA Football Recruiting & NIL</p>"
  + "<p><b>1. BREAKING: Extra year granted to HS Class of 2022</b><br>A Colorado federal judge ruled athletes who started in 2022-23 and just burned four years get a fifth.</p>"
  + "<p><b>2. What it hits: the new 5-for-5 rule</b><br>Athletes entering 2026-27 get five years over five years. Class of 2022 sued to be included and won.</p>"
  + "<p><b>3. NCAA is appealing</b><br>Expect a chaotic August portal window if large numbers regain a year.</p>"
  + "<p><b>4. Separate Tennessee injunction same day</b><br>Jalen Washington (Vanderbilt) and AJ Storr (Ole Miss) among those granted another year.</p>"
  + "<p><b>5. Baker to Congress: pass the bill</b><br>NCAA president says nationwide rules are impossible without federal intervention.</p>"
  + "<p><b>6. Big Ten and SEC flip to SUPPORT the bill</b><br>Friday night vote backs the Protect College Sports Act after new anti-circumvention language.</p>"
  + "<p><b>7. The cap number jumps</b><br>Athlete cap moves from $21.3M to $48.8M, folding in affiliated NIL deals.</p>"
  + "<p><b>8. Bill mechanics to know</b><br>Report NIL over $600. Agents register with a state, fees capped at 5%. One free transfer.</p>"
  + "<p><b>9. Timing is the ballgame</b><br>Sen. Schmitt expects a Senate floor vote this week.</p>"
  + "<p><b>10. 2027 board: last five-stars committed</b><br>WR Monshun Sales (Indiana) and RB David Gabriel Georges (Tennessee). Texas CB John Meredith III reclassifying to 2026.</p>"
  + "<p><b>11. Calendar overhaul vote THIS MONTH</b><br>Portal window moves to Monday after CFP quarterfinals. Final vote August, effective Jan 1, 2027.</p>"
  + "<p>📅 <b>RECRUITING CALENDAR</b></p>"
  + "<p>Aug 1-31: DEAD PERIOD. No in-person contact.<br>Sept 1 - Nov 30: QUIET PERIOD with 33 evaluation days.<br>Dead does not mean dark. Calls, texts, email stay legal.<br>Confirm 2026-27 dates on ncaa.org before showing families.</p>"
  + "<p>Change Your Best,<br>Coach Winslow 🏈☁️</p>";

  var recipientEmails = ["mike@coachwinslow.com", "mwinslow21@icloud.com", "winsolutions21@outlook.com", "Jeff@richiecontartesi.com"];

  sendToSlack(props.getProperty("NEXTPLAY_SLACK_WEBHOOK"), slackMessage);
  sendToDiscord(props.getProperty("NEXTPLAY_DISCORD_WEBHOOK"), discordMessage);

  for (var i = 0; i < recipientEmails.length; i++) {
    MailApp.sendEmail(recipientEmails[i], "C3 Daily News - NCAA Recruiting & NIL", "Please view in HTML.", {htmlBody: emailHtml});
  }
}
