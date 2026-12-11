+++
title = "Wann Worte mitdenken"
description = "Was die Denkspuren von Sprachmodellen über unsere innere Stimme verraten können: ein Essay über Schmierzettel, Neuralese und die Frage, wann ein Grund auch eine Ursache ist."
date = 2026-12-11
nr = "004"
befund = "ANALYSE"
+++

Du planst einen Besuch und versuchst herauszufinden, welchen Zug du nehmen musst. Im Kopf hast du die Abfahrtszeiten, den Fußweg zum Bahnhof und die Bitte, nicht vor drei aufzutauchen. Auf einen Zettel schreibst du: „Ich muss nicht möglichst früh da sein. Ich muss **nach drei** da sein.“ Plötzlich fällt dir auf, dass du die ganze Zeit die falsche Verbindung gesucht hast.

Du hast den Satz selbst geschrieben. Trotzdem hat dir der Zettel etwas gegeben, das dir vorher fehlte: eine Formulierung, die stehen blieb, während du weiterdachtest. Nichts daran ist rätselhaft. Und doch steckt darin eine Frage, die bis in die Philosophie des Geistes reicht: **Kann etwas, das unser Denken hervorbringt, seinerseits Teil des Denkens werden?**

Die Frage lässt sich neuerdings an Maschinen stellen, bei denen man einen solchen Rückweg vom Satz zur nächsten Berechnung gezielt verändern kann. Das macht Sprachmodelle zu einem interessanten Vergleichsfall für die menschliche innere Stimme. Vor allem zeigt es, dass wir zwei Dinge leicht verwechseln: einen Satz, der beim Denken hilft, und einen Satz, der erklärt, wie jemand auf eine Antwort gekommen ist.

## Wie ein Sprachmodell seinen eigenen Zettel liest

Ein großes Sprachmodell, auf Englisch *large language model* oder kurz LLM, macht aus deinem Text zunächst kleine Einheiten, sogenannte **Tokens**. Ein Token kann ein Wort sein, ein Wortteil oder ein Satzzeichen. Das Modell verarbeitet diese Einheiten in vielen Rechenschritten. Daraus entsteht eine Verteilung darüber, welches Token als Nächstes passen würde. Das ausgewählte Token kommt zum bisherigen Text hinzu. Dann geht es von vorn los, jetzt mit einem etwas längeren Text.

„Es sagt das nächste Token voraus“ beschreibt das Ziel dieser Berechnung. Es sagt noch wenig darüber, **welche Zwischenarbeit** nötig ist, um das Token auszuwählen. Um den Satz „Die Hauptstadt des Bundesstaats, in dem Dallas liegt, ist …“ zu vervollständigen, kann ein Modell Dallas zuerst mit Texas und Texas dann mit Austin verbinden. In einer [Fallstudie an Claude 3.5 Haiku](https://transformer-circuits.pub/2025/attribution-graphs/biology.html?slug=capital-state-dallas) fand ein Forschungsteam Hinweise auf genau einen solchen Zwischenschritt. „Texas“ musste dazu nicht auf dem Bildschirm erscheinen. Die Untersuchung rekonstruiert einen Teil der internen Berechnung in diesem Fall; sie liest keine vollständige Mitschrift des Modells aus.

Man kann den Umweg aber auch ausdrücklich in den Text holen. Das Modell erzeugt erst „Dallas liegt in Texas“ und arbeitet dann mit diesem Satz im Kontext weiter. Eine solche Folge sprachlicher Zwischenschritte heißt **Chain of Thought**, kurz CoT. [Nye und Kollegen](https://arxiv.org/abs/2112.00114) nannten den Ansatz ganz wörtlich einen *Scratchpad*, einen Schmierzettel. [Wei und Kollegen](https://proceedings.neurips.cc/paper/2022/hash/9d5609613524ecf4f15af0f7b31abca4-Abstract.html) zeigten später, dass Beispiele mit ausgeschriebenen Zwischenschritten großen Modellen bei mehreren Aufgaben helfen konnten. Im Chat ist allerdings eine nachträglich formulierte Erklärung oder eine angezeigte Zusammenfassung nicht automatisch die tatsächliche Folge der Zwischentokens.

Das Interessante am maschinellen Schmierzettel: Das Modell kann etwas schreiben, das einen Unterschied für den nächsten Schritt macht. Gleichzeitig können entscheidende Teile der Berechnung stattfinden, ohne je auf dem Zettel zu landen.

## Zwei Zettel, dieselbe Antwort

Stell dir zwei kleine Programme vor. Beide bekommen zwei Karten, eine rote und eine blaue. Auf jeder steht entweder eine Null oder eine Eins. Die Aufgabe lautet: „Zeigen die beiden Karten verschiedene Zahlen?“

Beide Programme sehen Rot **1**, Blau **0**. Beide schreiben auf ihren Zettel: „Rot zeigt eine Eins.“ Beide antworten: „Ja, verschieden.“ Aber Programm A vergleicht den Eintrag auf seinem Zettel mit der blauen Karte. Programm B vergleicht direkt die beiden Karten. Es schreibt denselben Satz, schaut danach aber nicht mehr auf den Zettel.

Das Entscheidende ist: Egal welche der vier Kartenkombinationen du ausprobierst, beide Programme schreiben denselben Zettel und geben dieselbe Antwort. Tausche nun nach dem Schreiben nur den Eintrag aus: „Rot zeigt eine Null.“ Die Karten bleiben auf dem Tisch. Programm A antwortet jetzt „Nein“, Programm B bleibt bei „Ja“. Selbst wenn du alle möglichen Durchläufe samt Zetteln aufgezeichnet hättest, könntest du die beiden Programme ohne diesen Eingriff nicht unterscheiden. Und auch bei A steht nicht alles auf dem Zettel, was die Antwort bestimmt: Die blaue Karte hat weiterhin Einfluss.

Das ist ein Gedankenexperiment, kein Befund über ein konkretes Sprachmodell. Es trennt aber zwei Fragen, die Forscher tatsächlich untersuchen:

1. **Wirkt der geschriebene Zwischenschritt auf die Antwort?** [Lanham und Kollegen](https://www.anthropic.com/research/measuring-faithfulness-in-chain-of-thought-reasoning) veränderten Denkspuren unter anderem durch Fehler und Umformulierungen. Wie stark die Antworten davon abhingen, variierte deutlich zwischen Aufgaben und Modellen.
2. **Berichtet der Zwischenschritt über das, was die Antwort beeinflusst?** [Chen und Kollegen](https://arxiv.org/abs/2505.05410) gaben Modellen Hinweise, die ihre Antworten beeinflussen konnten. Auch wenn ein Modell einem Hinweis folgte, erwähnte es ihn in der Denkspur oft nicht. Das sagt etwas über die Verlässlichkeit des Berichts unter diesen Testbedingungen, nicht darüber, ob das Modell bewusst etwas verschweigt.

Eine hübsche Erklärung kann also folgenlos sein. Umgekehrt kann eine wirklich benutzte Notiz ziemlich lückenhaft sein. Wer am Bildschirm auf einen langen Text wartet und anschließend „jetzt weiß ich, wie es gedacht hat“ sagt, überspringt genau diesen Unterschied.

## Kann ein Grund auch eine Ursache sein?

Du nimmst den späteren Zug. Als Erklärung sagst du: „Ich wollte nicht vor drei da sein.“ Das klingt vernünftig. Vielleicht bist du aber in Wahrheit zu spät aufgebrochen, um den früheren Zug zu erreichen. Dein Satz passt zur Handlung und kann sogar etwas Wahres über deine Wünsche sagen. Trotzdem war das, was er nennt, nicht unbedingt der Grund, **aus dem** du den späteren Zug genommen hast.

Der Philosoph Donald Davidson hat diese Unterscheidung in [*Actions, Reasons, and Causes*](https://doi.org/10.2307/2023177) ins Zentrum gerückt. Ein Grund kann eine Handlung verständlich machen. Um die tatsächliche Handlung zu erklären, muss er nach Davidson auch zu ihr beigetragen haben. Das ist die menschliche Entsprechung der Frage, ob das Programm seinen Zettel gelesen hat. Sie verlangt mehr als eine Begründung, die zur Antwort passt.

Damit kommen wir zur Frage nach dem Gehirn: Wenn Nervenzellen die Entscheidung hervorbringen, bleibt für den ausgesprochenen oder still gedachten Grund überhaupt etwas zu tun? [Jaegwon Kim](https://mitpress.mit.edu/9780262112345/mind-in-a-physical-world/) hat diese Schwierigkeit als Teil der Debatte um **mentale Verursachung** herausgearbeitet.

Ein möglicher Ausweg beginnt mit einer Unterscheidung. „Der Satz hat die Entscheidung verändert“ und „eine Veränderung im Gehirn hat die Entscheidung verändert“ können denselben Ablauf auf verschiedenen Ebenen beschreiben. Beim Umdenken gibt es keinen Augenblick, in dem der Satz körperlos aus dem Gehirn austritt und anschließend von außen auf die Nervenzellen einwirkt. Bei einem Zettel kommt ein Stück Papier in die Schleife; bei innerer Rede bleibt die Frage, welche Prozesse die Schleife innerhalb des Menschen tragen.

Damit ist Kims Einwand nicht erledigt. Warum sollten wir ausgerechnet **den Inhalt** als Ursache angeben und nicht etwa die auffällige Formulierung oder das Erinnern an einen früheren Fehler? Eine Antwort im Sinne des Philosophen [James Woodward](https://onlinelibrary.wiley.com/doi/10.1111/phpr.12095) wäre, nach dem Unterschied zu suchen, den gezielte Änderungen machen. Wenn „erst nach drei“ und „keinesfalls vor 15 Uhr“ denselben Wechsel der Verbindung bewirken, „spätestens um drei“ aber unter sonst gleichen Umständen einen anderen, erklärt der Inhalt etwas, das der Wortlaut allein nicht erklärt. Das ist eine prüfbare Lesart von „Sprache bildet ihre eigenen Kausalketten“: Die Regelmäßigkeit kann verschiedene Formulierungen und Träger überstehen. Jede einzelne Ausführung braucht trotzdem einen Träger.

## Was „Neuralese“ mit der Sprache des Denkens zu tun hat

Seit Microsofts Brad Smith Anfang Dezember im [Unternehmensblog](https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/) von *Neuralese* schrieb, klingt es leicht, als hätten KI-Modelle eine Sprache erfunden, die wir nur noch entschlüsseln müssten. Unter dem Schlagwort laufen verschiedene technische Ideen.

Bei [Coconut](https://arxiv.org/abs/2412.06769) wird ein interner **Vektor**, also hier eine Liste von Zahlen, als Eingabe für den nächsten Schritt desselben Modells verwendet. Das Modell muss daraus nicht erst ein Wort machen. Bei bestimmten Logikaufgaben schnitt das Verfahren besser ab als die untersuchte Text-CoT; beim Rechenaufgaben-Datensatz GSM8K war die Textvariante genauer. Und die Autoren beginnen ihr Training mit sprachlichen Zwischenschritten. Was sie zeigen, ist also gezielter: Für manche Aufgaben kann man bei der späteren Berechnung Wörter durch einen anderen Informationsträger ersetzen.

Bei [LatentMAS](https://proceedings.mlr.press/v306/zou26k.html) tauschen dagegen mehrere Agenten interne Repräsentationen über eine eigens dafür gebaute gemeinsame Arbeitsablage aus. Das ist weder derselbe Vorgang wie bei Coconut noch ein Nachweis, dass beliebige Agenten spontan eine gemeinsame Grammatik entwickeln. Ein Zahlenmuster kann für ein Modell nützlich sein, ohne sich sauber in einen Satz übersetzen zu lassen.

Der Zufall der Namen ist trotzdem reizvoll: In der Philosophie heißt eine mögliche „Sprache des Denkens“ seit Jerry Fodor oft *Mentalese*. Gemeint ist nicht die Stimme, die auf Deutsch oder Englisch zu dir spricht. Die Idee ist, dass Gedanken eine innere Struktur besitzen: Die Bestandteile von „Der Hund jagt die Katze“ lassen sich neu anordnen, und „Die Katze jagt den Hund“ bedeutet etwas anderes. In der [Debatte zwischen Fodor, Pylyshyn und dem Konnektionismus](https://www.sciencedirect.com/science/article/abs/pii/0010027788900315) geht es unter anderem darum, ob und wie ein Netzwerk diese systematische Struktur tragen kann. Kontinuierliche Zahlen schließen das nicht aus. Aber ein Vektor, den ein anderes Modell lesen kann, belegt die Struktur auch noch nicht. Dafür müsste man etwa zeigen, dass sich die Rollen von Jäger und Gejagtem im Modell gezielt austauschen lassen und der Effekt auch bei neuen Kombinationen auftritt.

## Denken wir also in Worten?

Die menschlichen Befunde sprechen gegen eine Antwort, die für alles Denken gilt. [Varley und Kollegen](https://doi.org/10.1073/pnas.0407470102) untersuchten drei Menschen mit schweren grammatischen Beeinträchtigungen. Die Teilnehmer konnten weiterhin bestimmte exakte Rechenaufgaben lösen, auch solche mit Klammern. Das zeigt, dass die Fähigkeit, grammatische Beziehungen in Sätzen zu verarbeiten, und die Fähigkeit, Beziehungen in einem mathematischen Ausdruck zu verarbeiten, auseinanderfallen können. Es zeigt nicht, dass die Teilnehmer keinerlei Sprache mehr zur Verfügung hatten oder dass Sprache ihnen beim Rechnenlernen nie geholfen hatte. [Fedorenko, Piantadosi und Gibson](https://www.nature.com/articles/s41586-024-07522-w) tragen weitere Befunde dafür zusammen, dass natürliche Sprache kein Pflichtmedium für jede Art von Denken ist.

Wörter können dennoch Aufgaben verändern. [Loewenstein und Gentner](https://www.sciencedirect.com/science/article/pii/S0010028504000751) fanden, dass räumliche Relationswörter Kindern bei einer bestimmten Zuordnungsaufgabe helfen konnten. Vielleicht ist das die gewöhnlichere Version dessen, was der Zettel mit der Zugverbindung macht: Ein passendes Wort hält eine Beziehung fest, die sonst in vielen Einzelheiten untergeht.

Andy Clark nennt solche Hilfen in [*Magic Words*](https://era.ed.ac.uk/items/a8841768-5f73-410e-83e2-a52665248578) Werkzeuge, die verändern, welche Arbeit das Gehirn selbst leisten muss. In [*The Extended Mind*](https://www.consc.net/papers/extended.html) gehen Clark und David Chalmers einen Schritt weiter: Unter bestimmten Bedingungen könnte ein äußeres Hilfsmittel sogar zum Denkprozess dazugehören. Peter Carruthers macht eine verwandte, aber andere [Vermutung über die innere Rolle natürlicher Sprache](https://www.cambridge.org/core/journals/behavioral-and-brain-sciences/article/abs/cognitive-functions-of-language/0CDF19278D6DB1919B2DEE655893AB46): Sie könnte Informationen aus unterschiedlichen kognitiven Bereichen zusammenbringen. Die interessante Frage ist dann nicht mehr „Denken wir in Worten?“, sondern: **Welche Denkaufgabe wird leichter, wenn wir uns selbst etwas sagen können?**

## Versteht das Modell, was es sich da sagt?

Hier hilft eine letzte Unterscheidung aus der Sprachphilosophie. Ein Modell kann mit dem Satz „Die Tasse steht links vom Buch“ richtig weiterrechnen: Aus Sicht einer gegenüber sitzenden Person sind links und rechts vertauscht. Ob das Modell die **richtige Tasse im Zimmer** meint, ist eine andere Frage. Dafür genügt es nicht, die grammatischen und räumlichen Beziehungen zwischen den Wörtern korrekt zu verarbeiten.

Diese Lücke ist Teil dessen, was Stevan Harnad das [Problem der Symbolverankerung](https://www.southampton.ac.uk/~harnad/Papers/Harnad/harnad90.sgproblem.html) nennt. [Bender und Koller](https://aclanthology.org/2020.acl-main.463/) ziehen bei ausschließlich aus Textform gelernten Systemen eine deutliche Grenze zur kommunikativen Bedeutung. [Piantadosi und Hill](https://arxiv.org/abs/2208.02957) halten dagegen, dass die Beziehungen zwischen internen Zuständen selbst schon wichtige Aspekte von Bedeutung ausmachen können. Das Beispiel mit der Tasse zeigt, warum man für die beiden Seiten unterschiedliche Experimente braucht: Eines prüft, welche Schlüsse ein System aus einer Darstellung ziehen kann; das andere prüft, worauf seine Darstellung in einer konkreten Situation bezogen ist. Ob es sich für das System nach etwas anfühlt, beides zu tun, misst keines dieser Experimente.

## Was ich als Nächstes testen würde

Ich würde einem offenen Modell eine kleine Aufgabe mit mehreren räumlichen Beziehungen geben. Dann würde ich nur einen bereits geschriebenen Zwischenschritt austauschen. Zuerst durch einen anders formulierten Satz mit derselben Bedeutung. Dann durch einen Satz, der eine einzige Beziehung umkehrt. Schließlich durch eine kleine Pfeilskizze oder eine andere vom Modell verarbeitbare Notation mit derselben Information. Entscheidend wäre nicht, ob die Genauigkeit irgendwie sinkt, sondern ob sich **genau der nächste Schluss** ändert, der sich aus der umgekehrten Beziehung ergeben sollte. Gleich lange Kontrolltexte und ein Vergleich mit unveränderten Durchläufen würden helfen, bloße Ablenkung oder das Befolgen eines neuen Hinweises vom Gebrauch des eigenen Zwischenschritts zu unterscheiden. Für die strengere Frage, welcher interne Zustand die Funktion erfüllt, geben [Geiger und Kollegen](https://proceedings.neurips.cc/paper/2021/hash/4f5c422f4d49a5a807eda27434231040-Abstract.html) einen Rahmen für gezielte Eingriffe.

Man kann sich eine menschliche Variante vorstellen: Stört eine gleichzeitige Sprechaufgabe gerade das Weiterverwenden einer sprachlich festgehaltenen Beziehung? Und verschwindet dieser Nachteil, wenn vor der Person ein Diagramm liegt? Eine ähnlich anstrengende nichtsprachliche Zweitaufgabe wäre dabei nötig. Sonst wüssten wir nur, dass zwei Dinge gleichzeitig anstrengender sind als eines.

Die Maschine beantwortet die Frage nach unserer inneren Stimme nicht. Sie bringt uns aber dazu, sie besser zu stellen. Beim Zugbeispiel wäre die entscheidende Frage nicht, ob der Satz auf dem Zettel klug klingt. Es wäre die Frage, ob du ohne ihn denselben Zug gefunden hättest.

### Zum Weiterlesen

- [*Tracing the Thoughts of a Large Language Model*, Anthropic-Forschungsblog](https://www.anthropic.com/research/tracing-thoughts-language-model): der anschauliche Einstieg in die Arbeit an inneren Rechenwegen, mit Beispielen zu Reimen und mehrstufigen Fragen.
- [*What Is Language For?*, MIT McGovern Institute](https://mcgovern.mit.edu/2024/06/19/what-is-language-for/): ein zugänglicher Einstieg in die These, dass menschliche Sprache vor allem Kommunikation ermöglicht.
- [*Magic Words*, Andy Clark](https://era.ed.ac.uk/items/a8841768-5f73-410e-83e2-a52665248578): das frei zugängliche Buchkapitel, das der Ausgangsidee dieses Essays am nächsten kommt.
