// Dutch verbs.
// IRREGULAR lines: class|infinitive|past singular|past plural|past participle|auxiliary|English
//   auxiliary: h = hebben, z = zijn, hz = both (zijn when there is a destination/change)
//   alternatives are separated by "/" (e.g. wilde/wou)
// REGULAR lines: infinitive|English|auxiliary|flags   (forms are generated with the 't kofschip rules)
//   flags: imp = impersonal (het regent), st=stem override
// SEPARABLE lines: infinitive|particle|auxiliary|English   (forms come from the base verb)

const IRREGULAR_RAW = `
U|zijn|was|waren|geweest|z|to be
U|hebben|had|hadden|gehad|h|to have
U|kunnen|kon|konden|gekund|h|can, to be able to
U|moeten|moest|moesten|gemoeten|h|must, to have to
U|willen|wilde/wou|wilden|gewild|h|to want
U|mogen|mocht|mochten|gemogen|h|may, to be allowed to
U|zullen|zou|zouden|—|h|shall, will
U|hoeven|hoefde|hoefden|gehoeven|h|to need to (with niet)
U|doen|deed|deden|gedaan|h|to do
U|zeggen|zei|zeiden|gezegd|h|to say
U|weten|wist|wisten|geweten|h|to know (a fact)
U|denken|dacht|dachten|gedacht|h|to think
U|brengen|bracht|brachten|gebracht|h|to bring
U|kopen|kocht|kochten|gekocht|h|to buy
U|verkopen|verkocht|verkochten|verkocht|h|to sell
U|zoeken|zocht|zochten|gezocht|h|to look for, to search
U|bezoeken|bezocht|bezochten|bezocht|h|to visit
U|staan|stond|stonden|gestaan|h|to stand
U|bestaan|bestond|bestonden|bestaan|h|to exist
U|verstaan|verstond|verstonden|verstaan|h|to understand (hear)
U|ontstaan|ontstond|ontstonden|ontstaan|z|to arise, to come into being
U|bedenken|bedacht|bedachten|bedacht|h|to think up, to come up with
I|blijven|bleef|bleven|gebleven|z|to stay, to remain
I|blijken|bleek|bleken|gebleken|z|to turn out, to appear
I|bijten|beet|beten|gebeten|h|to bite
I|drijven|dreef|dreven|gedreven|h|to float
I|glijden|gleed|gleden|gegleden|hz|to slide, to glide
I|grijpen|greep|grepen|gegrepen|h|to grab
I|begrijpen|begreep|begrepen|begrepen|h|to understand
I|hijsen|hees|hesen|gehesen|h|to hoist
I|kijken|keek|keken|gekeken|h|to look, to watch
I|knijpen|kneep|knepen|geknepen|h|to pinch, to squeeze
I|krijgen|kreeg|kregen|gekregen|h|to get, to receive
I|lijden|leed|leden|geleden|h|to suffer
I|lijken|leek|leken|geleken|h|to seem, to resemble
I|mijden|meed|meden|gemeden|h|to shun, to avoid
I|vermijden|vermeed|vermeden|vermeden|h|to avoid
I|prijzen|prees|prezen|geprezen|h|to praise
I|rijden|reed|reden|gereden|hz|to drive, to ride
I|schijnen|scheen|schenen|geschenen|h|to shine, to seem
I|verschijnen|verscheen|verschenen|verschenen|z|to appear, to be published
I|schrijven|schreef|schreven|geschreven|h|to write
I|beschrijven|beschreef|beschreven|beschreven|h|to describe
I|slijpen|sleep|slepen|geslepen|h|to sharpen
I|slijten|sleet|sleten|gesleten|hz|to wear out
I|smijten|smeet|smeten|gesmeten|h|to fling, to hurl
I|snijden|sneed|sneden|gesneden|h|to cut
I|stijgen|steeg|stegen|gestegen|z|to rise, to climb
I|strijden|streed|streden|gestreden|h|to fight, to battle
I|strijken|streek|streken|gestreken|h|to iron
I|verdwijnen|verdween|verdwenen|verdwenen|z|to disappear
I|wijzen|wees|wezen|gewezen|h|to point
I|bewijzen|bewees|bewezen|bewezen|h|to prove
I|zwijgen|zweeg|zwegen|gezwegen|h|to be silent
I|ontbijten|ontbeet|ontbeten|ontbeten|h|to have breakfast
I|overlijden|overleed|overleden|overleden|z|to pass away
I|vergelijken|vergeleek|vergeleken|vergeleken|h|to compare
II|bieden|bood|boden|geboden|h|to offer
II|verbieden|verbood|verboden|verboden|h|to forbid
II|bedriegen|bedroog|bedrogen|bedrogen|h|to deceive, to cheat
II|buigen|boog|bogen|gebogen|h|to bend, to bow
II|duiken|dook|doken|gedoken|hz|to dive
II|fluiten|floot|floten|gefloten|h|to whistle
II|genieten|genoot|genoten|genoten|h|to enjoy
II|gieten|goot|goten|gegoten|h|to pour
II|kiezen|koos|kozen|gekozen|h|to choose, to elect
II|kruipen|kroop|kropen|gekropen|hz|to crawl
II|liegen|loog|logen|gelogen|h|to lie (tell a lie)
II|ruiken|rook|roken|geroken|h|to smell
II|schieten|schoot|schoten|geschoten|h|to shoot
II|schuiven|schoof|schoven|geschoven|h|to push, to slide
II|sluipen|sloop|slopen|geslopen|hz|to sneak
II|sluiten|sloot|sloten|gesloten|h|to close, to shut
II|besluiten|besloot|besloten|besloten|h|to decide
II|snuiven|snoof|snoven|gesnoven|h|to sniff
II|spuiten|spoot|spoten|gespoten|h|to spray
II|verliezen|verloor|verloren|verloren|h|to lose
II|vliegen|vloog|vlogen|gevlogen|hz|to fly
II|vriezen|vroor|vroren|gevroren|h|to freeze
II|zuigen|zoog|zogen|gezogen|h|to suck
II|wegen|woog|wogen|gewogen|h|to weigh
II|bewegen|bewoog|bewogen|bewogen|h|to move
II|scheren|schoor|schoren|geschoren|h|to shave
III|beginnen|begon|begonnen|begonnen|z|to begin, to start
III|binden|bond|bonden|gebonden|h|to tie, to bind
III|verbinden|verbond|verbonden|verbonden|h|to connect
III|dringen|drong|drongen|gedrongen|hz|to push, to crowd
III|drinken|dronk|dronken|gedronken|h|to drink
III|verdrinken|verdronk|verdronken|verdronken|z|to drown
III|dwingen|dwong|dwongen|gedwongen|h|to force
III|klimmen|klom|klommen|geklommen|hz|to climb
III|klinken|klonk|klonken|geklonken|h|to sound
III|krimpen|kromp|krompen|gekrompen|z|to shrink
III|schrikken|schrok|schrokken|geschrokken|z|to be startled, to get a fright
III|spinnen|spon|sponnen|gesponnen|h|to spin, to purr
III|springen|sprong|sprongen|gesprongen|hz|to jump
III|stinken|stonk|stonken|gestonken|h|to stink
III|vinden|vond|vonden|gevonden|h|to find, to think (opinion)
III|winnen|won|wonnen|gewonnen|h|to win
III|zingen|zong|zongen|gezongen|h|to sing
III|zinken|zonk|zonken|gezonken|z|to sink
III|zwemmen|zwom|zwommen|gezwommen|hz|to swim
III|gelden|gold|golden|gegolden|h|to apply, to be valid
III|schelden|schold|scholden|gescholden|h|to swear, to call names
III|smelten|smolt|smolten|gesmolten|z|to melt
III|trekken|trok|trokken|getrokken|hz|to pull
III|vertrekken|vertrok|vertrokken|vertrokken|z|to leave, to depart
III|vechten|vocht|vochten|gevochten|h|to fight
III|treffen|trof|troffen|getroffen|h|to hit, to meet
III|melken|molk|molken|gemolken|h|to milk
III|schenken|schonk|schonken|geschonken|h|to pour, to donate
III|zenden|zond|zonden|gezonden|h|to send
III|verbergen|verborg|verborgen|verborgen|h|to hide
III|helpen|hielp|hielpen|geholpen|h|to help
III|sterven|stierf|stierven|gestorven|z|to die
III|werpen|wierp|wierpen|geworpen|h|to throw
III|werven|wierf|wierven|geworven|h|to recruit
III|zwerven|zwierf|zwierven|gezworven|h|to wander, to roam
III|bederven|bedierf|bedierven|bedorven|hz|to spoil
III|worden|werd|werden|geworden|z|to become
IV|breken|brak|braken|gebroken|hz|to break
IV|nemen|nam|namen|genomen|h|to take
IV|spreken|sprak|spraken|gesproken|h|to speak
IV|bespreken|besprak|bespraken|besproken|h|to discuss
IV|steken|stak|staken|gestoken|h|to stab, to sting, to put
IV|stelen|stal|stalen|gestolen|h|to steal
IV|bevelen|beval|bevalen|bevolen|h|to order, to command
IV|komen|kwam|kwamen|gekomen|z|to come
V|bidden|bad|baden|gebeden|h|to pray
V|eten|at|aten|gegeten|h|to eat
V|vreten|vrat|vraten|gevreten|h|to devour, to eat (animals)
V|vergeten|vergat|vergaten|vergeten|hz|to forget
V|geven|gaf|gaven|gegeven|h|to give
V|lezen|las|lazen|gelezen|h|to read
V|genezen|genas|genazen|genezen|hz|to heal, to cure
V|liggen|lag|lagen|gelegen|h|to lie (be lying down)
V|meten|mat|maten|gemeten|h|to measure
V|treden|trad|traden|getreden|z|to step, to tread
V|zitten|zat|zaten|gezeten|h|to sit
V|zien|zag|zagen|gezien|h|to see
VI|dragen|droeg|droegen|gedragen|h|to carry, to wear
VI|graven|groef|groeven|gegraven|h|to dig
VI|slaan|sloeg|sloegen|geslagen|h|to hit, to strike
VI|varen|voer|voeren|gevaren|hz|to sail
VI|ervaren|ervoer|ervoeren|ervaren|h|to experience
VI|jagen|joeg/jaagde|joegen/jaagden|gejaagd|h|to hunt
VI|vragen|vroeg|vroegen|gevraagd|h|to ask
VI|zweren|zwoer|zwoeren|gezworen|h|to swear (an oath)
VI|scheppen|schiep|schiepen|geschapen|h|to create
VI|heffen|hief|hieven|geheven|h|to raise, to levy
VI|waaien|woei/waaide|woeien/waaiden|gewaaid|h|to blow (wind)
VII|blazen|blies|bliezen|geblazen|h|to blow
VII|gaan|ging|gingen|gegaan|z|to go
VII|hangen|hing|hingen|gehangen|h|to hang
VII|houden|hield|hielden|gehouden|h|to hold, to keep
VII|onthouden|onthield|onthielden|onthouden|h|to remember, to memorize
VII|laten|liet|lieten|gelaten|h|to let, to leave
VII|verlaten|verliet|verlieten|verlaten|h|to leave (a place/person)
VII|lopen|liep|liepen|gelopen|hz|to walk
VII|roepen|riep|riepen|geroepen|h|to call, to shout
VII|slapen|sliep|sliepen|geslapen|h|to sleep
VII|vallen|viel|vielen|gevallen|z|to fall
VII|bevallen|beviel|bevielen|bevallen|z|to please, to give birth
VII|vangen|ving|vingen|gevangen|h|to catch
VII|ontvangen|ontving|ontvingen|ontvangen|h|to receive
VIII|bakken|bakte|bakten|gebakken|h|to bake, to fry
VIII|barsten|barstte|barstten|gebarsten|z|to burst, to crack
VIII|braden|braadde|braadden|gebraden|h|to roast
VIII|heten|heette|heetten|geheten|h|to be called (named)
VIII|lachen|lachte|lachten|gelachen|h|to laugh
VIII|laden|laadde|laadden|geladen|h|to load, to charge
VIII|malen|maalde|maalden|gemalen|h|to grind
VIII|raden|raadde/ried|raadden/rieden|geraden|h|to guess
VIII|scheiden|scheidde|scheidden|gescheiden|hz|to separate, to divorce
VIII|spannen|spande|spanden|gespannen|h|to stretch, to tighten
VIII|vouwen|vouwde|vouwden|gevouwen|h|to fold
VIII|wassen|waste|wasten|gewassen|h|to wash
VIII|weven|weefde|weefden|geweven|h|to weave
VIII|zouten|zoutte|zoutten|gezouten|h|to salt
`;

const REGULAR_RAW = `
maken|to make
werken|to work
wonen|to live (reside)
leven|to live, to be alive
leren|to learn, to teach
spelen|to play
praten|to talk
luisteren|to listen
wachten|to wait
horen|to hear
voelen|to feel
gebruiken|to use
betalen|to pay
bellen|to call (phone), to ring
proberen|to try||st=probeer
gebeuren|to happen|z|imp
stoppen|to stop|hz
volgen|to follow
noemen|to name, to call
kennen|to know (a person/place)
geloven|to believe
hopen|to hope
antwoorden|to answer
tellen|to count
vertellen|to tell
leggen|to lay, to put (flat)
zetten|to put, to place (upright)
halen|to fetch, to get
sturen|to send, to steer
koken|to cook, to boil
fietsen|to cycle|hz
wandelen|to walk, to hike|hz
reizen|to travel|hz
dansen|to dance
huilen|to cry
missen|to miss
kosten|to cost
duren|to last
openen|to open
oefenen|to practise
passen|to fit, to try on
studeren|to study||st=studeer
trouwen|to marry|hz
veranderen|to change|hz
verhuizen|to move (house)|hz
vertalen|to translate
herhalen|to repeat
ontmoeten|to meet
bedoelen|to mean
bedanken|to thank
beloven|to promise
beantwoorden|to answer (a question)
beslissen|to decide
bestellen|to order
betekenen|to mean (signify)
bewaren|to keep, to save
herkennen|to recognize
ontdekken|to discover
ontwikkelen|to develop
verdienen|to earn, to deserve
verklaren|to explain, to declare
verbeteren|to improve, to correct
verwachten|to expect
verzamelen|to collect
herinneren|to remind, to remember (zich)
delen|to share, to divide
dromen|to dream
durven|to dare
gooien|to throw
groeien|to grow|z
haten|to hate
huren|to rent
kloppen|to knock, to be correct
kussen|to kiss
lenen|to borrow, to lend
letten|to pay attention (op)
mailen|to email
pakken|to grab, to take
plannen|to plan
poetsen|to polish, to brush (teeth)
regelen|to arrange, to sort out
rennen|to run|hz
roken|to smoke
rusten|to rest
schudden|to shake
sporten|to work out, to do sports
storen|to disturb
tekenen|to draw, to sign
trainen|to train
twijfelen|to doubt
vieren|to celebrate
vissen|to fish
vullen|to fill
wekken|to wake (someone)
wennen|to get used to|z
wensen|to wish
winkelen|to shop
zeilen|to sail|hz
zorgen|to take care, to make sure
branden|to burn
bouwen|to build
blaffen|to bark
borstelen|to brush
breien|to knit
drukken|to press, to print
eindigen|to end|hz
fluisteren|to whisper
groeten|to greet
klagen|to complain
knippen|to cut (with scissors)
landen|to land|hz
leiden|to lead
lukken|to succeed, to work out|z|imp
mislukken|to fail|z|imp
naaien|to sew
plukken|to pick
regenen|to rain||imp
sneeuwen|to snow||imp
ruilen|to swap, to exchange
schilderen|to paint
schreeuwen|to scream, to shout
slagen|to pass (an exam), to succeed|z
stemmen|to vote
tonen|to show
typen|to type
vertrouwen|to trust
waarschuwen|to warn
zoenen|to kiss
zuchten|to sigh
zwaaien|to wave
dalen|to descend, to go down|z
starten|to start|hz
douchen|to shower
juichen|to cheer
krabben|to scratch
lijmen|to glue
redden|to save, to rescue
scheuren|to tear|hz
straffen|to punish
spellen|to spell
verven|to paint (walls)
overtuigen|to convince
ademen|to breathe
zweten|to sweat
plakken|to stick
schoppen|to kick
duwen|to push
huppelen|to skip, to hop
fotograferen|to photograph||st=fotografeer
feliciteren|to congratulate||st=feliciteer
controleren|to check||st=controleer
reserveren|to book, to reserve||st=reserveer
parkeren|to park||st=parkeer
reageren|to react||st=reageer
organiseren|to organize||st=organiseer
interesseren|to interest||st=interesseer
discussiëren|to discuss, to argue||st=discussieer
emigreren|to emigrate|z|st=emigreer
opereren|to operate||st=opereer
regeren|to govern||st=regeer
telefoneren|to phone||st=telefoneer
`;

const SEPARABLE_RAW = `
opstaan|op|z|to get up
aankomen|aan|z|to arrive
meenemen|mee|h|to take along
uitgaan|uit|z|to go out
weggaan|weg|z|to go away, to leave
teruggaan|terug|z|to go back
terugkomen|terug|z|to come back
binnenkomen|binnen|z|to come in, to enter
afspreken|af|h|to arrange, to agree (to meet)
meedoen|mee|h|to take part, to join in
aanbieden|aan|h|to offer
aantrekken|aan|h|to put on (clothes), to attract
uittrekken|uit|h|to take off (clothes)
opgeven|op|h|to give up
ophouden|op|h|to stop, to quit
opschrijven|op|h|to write down
doorgaan|door|z|to continue, to go on
meevallen|mee|z|to turn out better than expected
tegenvallen|tegen|z|to be disappointing
afwassen|af|h|to do the dishes
aankijken|aan|h|to look at (someone)
uitzien|uit|h|to look (appearance)
opbellen|op|h|to call (phone)
uitnodigen|uit|h|to invite
opruimen|op|h|to tidy up
schoonmaken|schoon|h|to clean
afmaken|af|h|to finish
uitleggen|uit|h|to explain
voorstellen|voor|h|to introduce, to propose
invullen|in|h|to fill in
ophalen|op|h|to pick up, to collect
aanzetten|aan|h|to turn on
uitzetten|uit|h|to turn off
klaarmaken|klaar|h|to prepare
aanraden|aan|h|to recommend
inschrijven|in|h|to register, to sign up
`;

// Present-tense overrides: [ik, jij, hij]
const PRESENT_OVERRIDES = {
  zijn: ['ben', 'bent', 'is'],
  hebben: ['heb', 'hebt', 'heeft'],
  kunnen: ['kan', 'kunt/kan', 'kan'],
  willen: ['wil', 'wilt/wil', 'wil'],
  mogen: ['mag', 'mag', 'mag'],
  zullen: ['zal', 'zult/zal', 'zal'],
  komen: ['kom', 'komt', 'komt'],
  houden: ['houd/hou', 'houdt', 'houdt'],
  bevelen: ['beveel', 'beveelt', 'beveelt'],
};

// Most frequent verbs first: new verbs are introduced in this order.
const VERB_PRIORITY = `zijn hebben gaan komen doen maken kunnen moeten willen zeggen zien weten denken geven nemen krijgen
staan zitten liggen worden blijven vinden kijken mogen zullen eten drinken slapen werken wonen leven lopen spreken lezen
schrijven horen vragen betalen kopen beginnen houden helpen brengen laten zoeken spelen leren praten luisteren wachten
begrijpen bellen opstaan aankomen rijden fietsen proberen gebruiken voelen hopen kennen verliezen winnen vergeten
koken lachen huilen opbellen schoonmaken uitgaan meenemen afspreken vertellen antwoorden ontmoeten vertrekken trekken
dragen zingen slaan vallen verkopen beslissen bestellen kiezen sluiten openen veranderen verhuizen reizen bezoeken
roepen springen zwemmen vliegen stoppen gebeuren uitnodigen uitleggen opruimen ophalen afmaken aantrekken`;
