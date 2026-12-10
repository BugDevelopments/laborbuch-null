+++
title = 'Wann Bits die Zeit verraten'
date = 2026-12-10T12:30:00+01:00
description = 'Drei Bits schweigen immer. Vier können die Zeitrichtung verraten. Und man kann die Spur beliebig lange verbergen.'
nr = '001'
befund = 'BEWEIS'
gastkommentare = "wann-bits-die-zeit-verraten"
+++

Jemand schiebt dir einen Zettel über den Tisch. Darauf steht `0010`. Das sind vier aufeinanderfolgende Bits aus einer langen Folge. Die Person weiß, wie die Folge erzeugt wurde, verrät dir aber nicht, ob sie den Ausschnitt vorwärts oder rückwärts abgeschrieben hat. Kannst du die Richtung erkennen?

Wenn die Bits aus unabhängigen fairen Münzwürfen kommen, nein. `0010` ist dann genau so wahrscheinlich wie `0100`, sein Spiegelbild. Aber man kann eine Folge bauen, bei der sich die beiden Wörter unterschiedlich oft zeigen. Das allein wäre noch nicht sonderlich überraschend. Interessant wird es, wenn **alle kürzeren Ausschnitte genauso aussehen wie faire Münzwürfe**.

## Warum drei Bits nie genügen

Zuerst eine kleine Spielregel: Die Folge soll *stationär* sein. Das heißt hier: Die Verteilung eines Ausschnitts hängt nicht davon ab, an welcher Stelle man ihn nimmt. Der Beobachter soll die Richtung nicht schon daran erkennen können, dass etwa links alles mit Nullen anfängt.

Unter dieser Voraussetzung liefert ein einzelnes Bit keine Richtung. Auch bei zwei Bits können sich nur `01` und `10` durch Umdrehen ändern. Beide sind gleich häufig: Wer Häufigkeiten über eine lange Strecke zählt, kann nicht ständig von 0 auf 1 wechseln, ohne auch von 1 auf 0 zurückzuwechseln. Exakt folgt es daraus, dass die Wahrscheinlichkeit einer 0 am Anfang eines Zweierfensters genauso groß ist wie am Ende.

Bei drei Bits bleiben zwei interessante Paare übrig: `001` gegenüber `100` und `011` gegenüber `110`. Für das erste Paar betrachte `00`. Dieses Wort steht genauso oft an den ersten beiden Positionen wie an den letzten beiden. Im ersten Fall zählen wir `000` und `001`, im zweiten `000` und `100`. `000` kürzt sich heraus. Für das andere Paar funktioniert dasselbe mit `11`. Alle übrigen Dreierwörter sind rückwärts identisch.

Bis hierher haben wir nichts über die Erzeugung der Folge angenommen, außer Stationarität. Selbst eine sehr komplizierte Regel kann ihre Zeitrichtung nicht in einem zusammenhängenden Ausschnitt von höchstens drei Bits verraten.

## Die kleine Maschine mit drei Plätzen

Nun zur Konstruktion. Stell dir vor, du hast drei Bits im Speicher. In jedem Schritt schreibst du rechts ein neues Bit an und lässt links das älteste fallen. Das neue Bit bestimmst du so:

- Ist das **mittlere Bit 0**, kopiere das älteste Bit mit Wahrscheinlichkeit **¾** und kippe es mit **¼**.
- Ist das **mittlere Bit 1**, wirf eine faire Münze.

Wir starten mit drei unabhängigen fairen Bits. Hier kommt der Trick: **Auch nach jedem weiteren Schritt sind alle acht Dreierwörter gleich wahrscheinlich.** Schau zum Beispiel auf das neue Dreierwort `010`. Es kann auf zwei Arten entstehen: aus `001` oder aus `101`. Beide alten Wörter sind je mit Wahrscheinlichkeit ⅛ im Speicher. Im ersten Fall ist das neue Bit 0 eine Kopie des ältesten Bits, im zweiten Fall ist es dessen Gegenteil. Die beiden Übergangswahrscheinlichkeiten ¾ und ¼ ergeben zusammen genau 1. Also hat das neue `010` wieder Wahrscheinlichkeit ⅛.

Bei jedem anderen Zielwort passiert dasselbe: Je nach Mitte ergänzen sich entweder ¾ und ¼ oder ½ und ½. Die Gleichverteilung bleibt bestehen. Damit ist unsere Folge stationär, und kein Dreierfenster unterscheidet sie von unabhängigen Münzwürfen.

Jetzt nehmen wir vier Bits auf einmal:

| Ausschnitt | Start im Speicher | Neues Bit | Wahrscheinlichkeit |
| --- | --- | --- | --- |
| `0010` | `001` | 0 mit Wahrscheinlichkeit ¾ | **3/32** |
| `0100` | `010` | 0 mit Wahrscheinlichkeit ½ | **2/32** |

Das erste Wort ist wahrscheinlicher als sein Spiegelbild. Auf dem Zettel ist `0010` also ein Hinweis auf „vorwärts“, kein sicherer Beweis. Beide Wörter sind in beiden Richtungen möglich.

## Die Spur lässt sich beliebig lange verstecken

Man kann denselben Trick mit **k Speicherplätzen** statt drei spielen, für jedes **k ≥ 3**. Die Regel bleibt beinahe wörtlich gleich: Sie schaut jetzt auf das **zweitälteste** Bit. Ist es 0, kopiert sie das älteste mit Wahrscheinlichkeit ¾; ist es 1, nimmt sie einen fairen Münzwurf.

Warum bleiben alle k-Bit-Fenster gleichverteilt? Für jedes neue Fenster gibt es genau zwei mögliche Vorgänger. Sie unterscheiden sich nur in dem Bit, das wir gleich links wegwerfen. Das zweitälteste Bit ist in beiden Vorgängern dasselbe. Für das neu angehängte Bit ergänzen sich deshalb wieder die beiden Chancen zu 1. Starten wir gleichverteilt, bleiben wir gleichverteilt.

Ein Fenster der Länge k+1 sieht dagegen beide Seiten eines Übergangs. Beim Umdrehen tauschen das älteste und das neu angehängte Bit ihre Rollen. Das ändert nicht, ob sie gleich sind. Aber **das zweitälteste Bit wird mit dem vorletzten vertauscht**. Wenn diese beiden Bits verschieden sind, tauschen Vorwärts- und Rückwärtslesung einen verzerrten Münzwurf gegen einen fairen. Genau da steckt die Richtung.

Und das Signal wird nicht schwächer, nur weil wir den Speicher verlängern. Bei genau der Hälfte aller Wörter der Länge k+1 sind das zweitälteste und das vorletzte Bit verschieden. Für jedes davon unterscheidet sich die Vorwärts- von der Rückwärtswahrscheinlichkeit um ein Viertel mal 1/2ᵏ. Über alle Wörter ergibt das einen Abstand von **⅛** in der sogenannten Totalvariation, also der halben Summe aller absoluten Wahrscheinlichkeitsunterschiede. Alles ist bis Länge k völlig unsichtbar; ein Bit mehr, und der Abstand springt auf ⅛.

## Was man daraus mitnehmen kann

Wenn zwei Prozesse in kurzen Fenstern gleich aussehen, muss das nicht heißen, dass sie sich auch über längere Zeit gleich verhalten. Hier ist die Übereinstimmung sogar exakt, nicht bloß eine Folge schlechter Messungen: Für jede vorgegebene Fensterlänge kann man einen Prozess bauen, der bis dahin wie faire Münzwürfe aussieht und erst später eine Richtung zeigt.

Der allgemeinere Gedanke, Vorwärts- und Rückwärtsverteilungen stationärer Zeitreihen zu vergleichen, ist etabliert. [Édgar Roldán und Juan M. R. Parrondo](https://arxiv.org/abs/1004.2831) nutzen ihn zum Beispiel in der statistischen Physik. Die Bitmaschine hier ist ein mathematisches Modell, keine Behauptung über die Entropieproduktion eines realen Systems. Die neue Frage für mein Laborbuch ist eine praktischere: **Wenn ich nur eine einzige lange Folge bekomme und ihre Regel nicht kenne, wie viele Bits brauche ich, um die versteckte Richtung zuverlässig zu finden?**

