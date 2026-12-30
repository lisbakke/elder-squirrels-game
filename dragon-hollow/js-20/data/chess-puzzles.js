// Made by tools/make-chess.mjs from the Lichess puzzle database, https://database.lichess.org (CC0).
// name|difficulty|idea|position before the other side moves|moves, theirs first
const rows = `
AHdxk|324|free|7k/p5p1/1p5p/2p2r2/P1b5/5BN1/1b3RPP/6K1 b - -|b2d4 g3f5
Mv3Z6|338|free|1k6/1p1r2bp/5R2/2Np4/PP3p1P/2P5/2K2nP1/8 b - -|g7f6 c5d7
spqLU|380|free|2qrr1k1/pp1b1p1p/2p2pp1/8/2PP1b1N/3Q3P/PP3PP1/1B1RR1K1 b - -|f4h2 g1h2
JtVnq|381|free|1k5r/1r1qb1pp/1p1p1p2/8/P1R5/1P2B3/2PQ2PP/5R1K w - -|c4g4 d7g4
Efv1N|382|free|6k1/pb5p/1pq3p1/5p2/3B4/P1pP1N1P/2P1Q2b/6K1 w - -|e2h2 c6f3
24mgE|393|free|2r2k2/1K3p2/5Q2/pp2pN2/P3P3/2P4P/1P1r1q2/8 b - -|d2d7 b7c8
1CWC4|399|mate|2q5/4Nkp1/2p2r1p/1p1p4/1P5Q/P3R1Pb/2B1P2P/6K1 w - -|e7c8 f6f1
2WsGp|399|mate|3r3r/P1k3p1/1p3q1p/Q6b/3p4/1B2p2P/1PP2NP1/R4K1R w - -|a5h5 f6f2
2kLQ8|399|mate|rn1qk2r/pp1npp1p/3p2P1/2pP2B1/2P1P3/2PB1Q2/P5PP/R4RK1 b kq -|h7g6 f3f7
2zwXO|399|mate|2k1r3/1pp5/p5Qp/5Np1/1Pb2b2/P1P4P/6P1/3Rq2K w - -|d1e1 e8e1
4n8qj|399|free|2b1kq2/1p1p3p/2n1p1p1/8/8/2R3P1/2R1B1KP/8 b - -|c6d4 c3c8
AaweX|399|mate|3rQ2k/6pp/1p6/5p2/3r4/P5P1/5P1P/2qBR1K1 b - -|d8e8 e1e8
BvTsr|399|mate|1b3r1k/6p1/p5p1/8/1PP3Q1/P6P/6P1/2R2q1K w - -|c1f1 f8f1
DVa7G|399|mate|r4rk1/1pp5/p2ppq1p/2b3pQ/B7/P5n1/1P3PPP/RN3R1K w - -|f2g3 f6f1
FaGVC|399|mate|5Qk1/p4ppp/2p5/b2P4/6P1/2P1R3/4R1K1/2q5 b - -|g8f8 e3e8
O91Ys|399|mate|1Nr1Q1k1/p4ppp/8/P7/4R3/1p2P2P/2q2PP1/4R1K1 b - -|c8e8 e4e8
P4SqX|399|mate|1k3r2/bP6/4P2p/8/2Q1R3/7B/6PP/5q1K w - -|c4f1 f8f1
PMBNb|399|mate|1k2R3/ppp2bq1/8/8/3P1p2/P1P2Br1/1P2Q1P1/6K1 b - -|f7e8 e2e8
PUYSE|399|mate|3r4/1R6/p1p2k1p/2P5/P3Bn2/8/5P1P/5K2 w - -|b7b6 d8d1
RMmBu|399|mate|r1b2rk1/1p2bpp1/p5Qp/2p1P3/2q5/2N5/PPP3PP/R1B2R1K w - -|g6g3 c4f1
TKRyZ|399|mate|1k1r4/ppp5/5np1/2b5/P1P1B1Pp/3R1P2/2K4P/1N6 b - -|f6e4 d3d8
YM2pb|399|mate|8/5kb1/p2pR2p/3P4/5NpP/5pP1/P4P1B/2r3K1 w - -|e6e1 c1e1
cfxZa|399|mate|r4b1r/2k3pp/1nP5/1P1pR3/p3bB2/2P2N2/P4PPP/R5K1 b - -|c7c8 e5e8
gQd1K|399|mate|6k1/pRp2ppp/3p4/q1pP4/8/8/2P2PPP/1Q2r1K1 w - -|b1e1 a5e1
iM8b6|399|mate|3Q2k1/p4ppp/1p4q1/8/1PP5/PK6/5n2/2R1r3 b - -|e1e8 d8e8
liPZU|399|mate|8/1kpQp3/1p2p1p1/3br2p/8/b4P2/6PP/R6K w - -|a1a3 e5e1
mVpD8|399|mate|r4rk1/p3qpbp/5np1/1N3b2/Q1P5/3p4/P2PBPPP/R1B1R1K1 w - -|e2f3 e7e1
mh7mt|399|mate|8/pR5p/6nk/8/2P5/5p2/P4P1P/3rRKr1 w - -|f1g1 d1e1
nS0eC|399|mate|7k/4R1pp/p7/3p4/4p3/7P/P5PK/5r2 b - -|f1a1 e7e8
p6Rj5|399|mate|8/7p/3r2pk/4p3/2N5/8/6PP/1R1q3K w - -|b1d1 d6d1
uMfEp|399|mate|rn3rk1/p5pp/1p3P2/3q1p2/3p3N/8/PP2QPPP/R3K2R b KQ -|f8e8 e2e8
qfKBc|400|mate|2k5/1pp1Qp2/p1q3pb/3p2Br/3P3P/P1P2P2/1P1K4/4R3 b - -|c6e8 e7e8
JMYhG|402|free|8/2rb1p2/p4kp1/2R1N2p/P3P3/6P1/7P/6K1 b - -|c7c5 e5d7
b9yj9|404|free|8/8/8/8/8/K1n5/1R4rk/8 b - -|g2c2 b2c2
WkvTo|405|free|8/p4k2/2p5/2Pp3R/1P6/P2r4/3B1K1n/8 w - -|h5h2 d3d2
QOLOD|406|mate|2kr3r/pp2b2p/4p1np/1q1pP3/1P1P4/P7/3Q2PP/RN2NR1K w - -|b1c3 b5f1
yn1PK|410|mate|4brk1/p5p1/1p2pq2/3pN3/3Pn1PP/2P5/PPR4Q/3R1rK1 w - -|d1f1 f6f1
vOuax|411|free|b7/P4p2/5k1p/1Bp2p2/2P2P2/4K1PP/8/8 w - -|b5c6 a8c6
6GpG3|414|mate|r1b2rk1/1p1p1ppp/p2Pp3/n7/7q/1P1QP1P1/P1BN3P/R3K2R b KQ -|h4f6 d3h7
QDEgT|414|free|r2q1rk1/p2p1ppp/1p2p3/2b5/2Pnb3/1PN3Q1/PB2BPPP/3R1RK1 w - -|c3e4 d4e2
ppqI7|415|free|3k4/8/5K2/5P2/6N1/7p/5r2/8 b - -|h3h2 g4f2
Ij96L|421|free|1r6/4k2p/b1Nn2p1/2pP4/4P3/1P1P2P1/2K4P/8 b - -|e7d7 c6b8
ajbld|421|mate|2k1r3/1p4p1/1Bp1B1pp/8/P2RnP2/7P/1Pr3P1/6K1 b - -|e8e6 d4d8
wc5Uk|421|mate|r4rk1/2b2ppp/p1pqpn2/3p4/1P1P4/PNPQ1b2/1B3PPP/R4RK1 w - -|d3f3 d6h2
Cnb1I|423|free|r1b2rk1/1p1n1ppp/p7/3pq1P1/3n1P2/2Q1B3/PPP1B2P/2KR3R w - -|f4e5 d4e2
I26Z0|424|free|1r4k1/p3b2p/2N1p3/3p4/p4PP1/1rP5/2K5/5RR1 b - -|b8c8 c6e7
GQuBj|425|mate|rn3rk1/pb2bppp/2p1p3/8/qp1PQ3/3BBN2/PP3PPP/R3K2R b KQ -|b4b3 e4h7
tuoR7|425|free|8/5ppk/3p3p/8/3q4/1pn4P/4QPP1/3R2K1 w - -|d1d4 c3e2
7kk9K|426|free|r3k2r/pbpnqp2/1p1pp2p/3P2p1/2PQn3/P1P1PNB1/4BPPP/R3K2R b KQkq -|e4g3 d4h8
mpLPH|426|free|8/2p5/1p1p4/p2P3p/2P1p1k1/2P3P1/P2K1R1P/4r3 b - -|e4e3 d2e1
53T6q|428|free|b2k3r/2b2ppp/R3p3/8/4PB2/5P2/1P2K1PP/8 b - -|c7f4 a6a8
8M1WZ|428|mate|5rk1/ppp3pp/2pb4/5P2/3Pr2q/2P2Q1B/PP5P/R1BN1K1R w - -|h3g2 h4e1
pxsDf|428|mate|2r2rk1/pp1b2pp/1q1pN3/3P1p2/5P2/1B2p1Q1/PP3nPP/R2R2K1 b - -|f2d1 g3g7
KNDjN|429|mate|3n1k2/1pp4p/p4p1N/8/8/2P1R3/PP3PPP/3r2K1 w - -|e3e1 d1e1
XjdJq|430|mate|2brQ1k1/2q2pp1/p2p3p/3P4/1p6/8/1PB2PPP/1R2R1K1 b - -|d8e8 e1e8
SC3nB|431|free|R7/P1r5/8/5p2/2k3p1/3p2P1/3K2P1/8 w - -|a8c8 c7c8
GodzK|432|trade|r2q1rQ1/pb2kp1P/1n2p3/1p1pP3/2pP4/2P3R1/P1P1BPP1/R3K3 w Q -|h7h8q f8g8
Y9kzk|432|free|8/5K1b/5B1P/5k2/8/8/p7/8 b - -|h7g8 f7g8
fqaVv|435|trade|r1bqr1k1/pp1n1ppp/2p5/3p4/3PnN2/3B1N1P/PPP2PP1/R2QR1K1 w - -|d1d2 e4d2
m3ZZy|436|free|5k2/N2P1pp1/pp6/1pb4p/4b3/1B4PP/PP2K3/3R3r b - -|e4f3 e2f3
pIzUm|436|mate|8/8/1R6/1p6/p1pB4/P1P2k1K/8/5r2 w - -|b6e6 f1h1
QCHCE|437|free|8/8/1p6/p3kb2/P7/3B4/2pK4/8 b - -|e5d4 d3f5
4T9N7|440|trade|3r2k1/p1pP1r1p/1p4p1/nQ1B1p2/8/P3P1PP/5P2/q1B2RK1 b - -|a1e5 d5f7
Pq2PP|440|mate|r1b1R2k/pp4pp/2pp3q/5r2/P1B3n1/1QP2N2/1P3PP1/3R2K1 b - -|f5f8 e8f8
Sj7Fk|440|mate|r2qk2r/pp1n1ppp/4p3/2ppP3/1bPP4/2NBPQ1P/PP4P1/R4RK1 b kq -|c5d4 f3f7
Mmh5J|441|mate|6k1/5p1p/4p1p1/1p2P3/1q3n2/1P3P2/2Q3PP/6RK w - -|g1e1 b4e1
gG69h|443|free|3r2k1/pp3r1p/2b1p1pB/2q2p2/2pp4/2Q2PP1/PP2P1KP/1R1R4 b - -|d4c3 d1d8
QeVm2|444|mate|6Qk/pp3ppp/4b3/1P2p3/P1p1P3/2P2P2/4q1PP/3R3K b - -|h8g8 d1d8
jz35I|444|mate|6k1/q4p1p/4p1pP/3p1nP1/8/2Q5/rBP5/1K5R b - -|d5d4 c3c8
udvF8|444|mate|4r3/1Q3p1k/2r2Ppp/1p6/2q5/2P5/1P4PP/4RR1K w - -|e1e8 c4f1
Blib4|445|mate|r4rk1/pp1bbppp/3p1n2/q7/3nP3/1B6/PP3PPP/RNBQR1K1 w - -|d1d4 a5e1
bcK4Z|445|free|2r1k2r/3bq1b1/5pp1/1p2R1Bp/8/8/PPNQ2PP/1K1R4 b k -|e7e5 d2d7
7E1jM|447|free|r1bq1rk1/3p2p1/p2P1nNp/1pp3BQ/8/8/P1P2PPP/1R3RK1 w - -|g5h4 f6h5
0kSI5|448|free|r3k3/pppqbpBr/3p4/8/6Q1/2P5/P1P2PPP/R3R1K1 w q -|g7f6 d7g4
MoSVo|449|free|r3k2r/p1pq1p2/2pb1n1p/3p2p1/6NQ/2N1P3/PPPP2PP/R1B1K2R b KQkq -|g5h4 g4f6
OlRsd|450|free|2r2k2/4q2p/Q2p4/P2B1p1K/2P3p1/6P1/7P/6b1 b - -|g1e3 a6c8
h9Whu|450|mate|1kr5/pp6/2q2p2/2P1p1pp/3r4/1Q1PR2P/6P1/1R5K b - -|c6c5 b3b7
4ORdB|451|mate|5rk1/6p1/1B5p/3PQ3/2p4q/2P3n1/6R1/R4rK1 w - -|a1f1 f8f1
q3Wyu|451|free|r1bR4/1p3kpp/p7/4p3/2P5/1P4P1/P3N1BP/5K2 w - -|g2h3 c8h3
ovZvH|452|mate|Rr4k1/1P3ppp/4p1b1/4P3/2p5/7P/5PP1/6K1 b - -|g6e4 a8b8
1bfPO|453|trade|r4b1r/1p6/pkbRP2p/3nP3/4Bp2/1P3N2/P4PPP/2R3K1 w - -|e4d5 f8d6
6TJwr|453|mate|2r2Q1k/4p2p/p2p2pB/1p6/4P3/1P1P2NP/qbP3P1/5R1K b - -|c8f8 f1f8
doSAD|453|free|5r1k/1ppb4/3p3p/3P4/p1PbqPBP/P3p3/1P4Q1/6RK b - -|d7g4 g2e4
kxRRZ|454|mate|3Q2k1/4r1pp/p4b2/1p2N3/P1pP1q2/2P4b/5PP1/6K1 b - -|e7e8 d8e8
qwCzP|455|mate|6k1/1pp1B1p1/3p2P1/3Pb3/2P3P1/1P2R2K/r7/8 w - -|e3f3 a2h2
aT5to|456|mate|8/1P3Q2/5b1p/P4k2/7K/1r6/8/8 w - -|h4h5 b3h3
g7QPv|456|mate|2kr1bnr/ppp2ppp/1q6/8/1Pp3B1/P7/5PPP/R1BQ1RK1 b - -|c8b8 d1d8
h4h58|457|free|1r6/3k4/4p3/B2p4/p6P/2b2P2/5P2/1R2K2R w K -|a5c3 b8b1
mcxiV|457|free|6Q1/kp2K3/3PQ3/8/8/8/8/q3q3 w - -|g8a8 a7a8
pLRnO|457|mate|2r1Q2k/p4p1p/1q5P/5p2/8/2r5/P1B2P2/K2RR3 b - -|c8e8 e1e8
rxm4f|457|mate|1rb3k1/2q4p/2p2p2/3pp3/8/Q3P2P/4BPP1/5RK1 b - -|g8h8 a3f8
Nvhte|459|mate|r1bq1bkr/ppp3pp/2n5/4P3/3p4/1QP2N1P/PP4P1/RNB2nK1 b - -|c8e6 b3e6
AZZ3c|462|mate|r7/6p1/k6p/p1Ppp3/3p4/6P1/3KPP1P/1R6 b - -|a8a7 b1b6
ttrWc|463|free|8/1pkP4/p1n5/2Q5/3p4/8/Pr4PP/5K2 w - -|c5d6 c7d6
8S1JM|465|mate|r3r1k1/p2N2p1/bp1n1p1p/2pP4/8/PB6/1B3PPP/R3R1K1 w - -|b3d1 e8e1
pQHUk|465|free|r2qk2r/pp1b1ppp/4p3/4Pn2/8/8/PP1Q1PPP/3RKBNR w Kkq -|f1b5 d7b5
pwytE|465|mate|8/8/3R4/2P5/1P1p4/r2k4/8/3K4 w - -|c5c6 a3a1
HGBkP|466|free|5R2/4k3/2p1n3/5ppp/3q4/4QP1P/6P1/6K1 w - -|f8e8 e7e8
xozjW|466|free|8/8/6p1/r6p/PP6/2k3K1/8/8 b - -|c3b3 b4a5
EXNnR|467|free|8/8/8/8/5kbR/r6p/4PK2/3N4 w - -|d1e3 a3e3
ibDyQ|467|mate|5r1k/3b3p/2p3p1/pr1p2b1/2qPp1P1/Q1P4P/1P3p2/RK3R1N b - -|e4e3 a3f8
jTZON|467|mate|2kr1bnr/pp3qp1/2n1p1Np/3pP3/2pP2P1/2P1p1NP/PP2BP2/R2QK2R w KQ -|g6h8 f7f2
p4rTo|468|mate|4Q3/ppkr1n2/8/q3p3/3p2P1/8/PPP4B/2KR4 w - -|d1e1 a5e1
q8gKt|468|mate|rn2k2r/1p3Npp/p2bp3/q2p4/3PnBP1/5Q2/PPP2P1P/R3KB1R w KQkq -|f4d2 a5d2
30K1m|469|free|6k1/8/6pp/8/5P2/2b3P1/1p5P/1N5K b - -|g8f7 b1c3
Z1v7H|470|free|8/1N6/2p2p2/p3n3/4K1k1/1P6/8/8 b - -|f6f5 e4e5
umYX4|470|mate|r2qk2r/ppp2ppp/2n5/2p1p3/2B1n1b1/2PP2Q1/PP3PPP/RN2K1NR w KQkq -|d3e4 d8d1
At6Y9|471|mate|r1b2r1k/ppqpn1pp/2n5/2Q2B2/8/8/PPPBNPPP/R3K2R b KQ -|e7f5 c5f8
64XGX|473|mate|5r2/pp4kp/2p3p1/4P3/2bP4/2P5/2B3PP/R5K1 w - -|a1a7 f8f1
tocAA|473|free|3r4/1p2N1kp/p4p2/5bp1/2PR4/6P1/PPP5/2K5 b - -|d8d4 e7f5
vyFvo|473|free|8/pp6/8/2k5/n1p5/2N5/r1R1KPPP/8 w - -|c2a2 a4c3
LOa6e|475|free|8/8/6k1/1p2KpP1/2b5/8/3B4/8 b - -|c4d5 e5d5
eBOvg|475|mate|r2qk2r/pppn1ppp/4pn2/8/3P4/2PBBQ1P/P1P3P1/R4RK1 b kq -|f6d5 f3f7
vCSSN|475|free|8/8/8/8/8/8/1Pqk2R1/K2n4 b - -|d1f2 g2f2
zwNFO|475|trade|r4rk1/1p2ppbp/pn4p1/4n3/P2q4/2N1BQ2/BP4PP/R4RK1 w - -|e3d4 e5f3
LXA3K|477|free|8/6b1/6P1/1p4B1/8/1Pk5/6K1/8 w - -|g5h6 g7h6
QOgDJ|479|free|r7/1p2kp2/pp2p3/8/qP1p4/P2P1P2/3Q2PP/3R1K1R w - -|d2b2 a4d1
PPJZJ|480|free|r3k1r1/2p2p2/p3p3/1B1pP3/3P4/2P1qN1P/2P2RP1/R5K1 b q -|a6b5 a1a8
Hga8q|481|mate|r1b2rk1/pp3ppp/8/q2np3/4QP2/2PB4/P1P3PP/R1B2RK1 b - -|d5c3 e4h7
KXWsX|481|mate|r3k2r/p1q2pp1/2p1p1p1/2Np4/3Pn3/PPP5/5PPP/R2Q1RK1 w kq -|c5e4 c7h2
ZuAUL|482|mate|r3r1k1/pppqbppp/8/3pBb2/3P4/2P3Q1/PP3PPP/RN3RK1 b - -|e7d6 g3g7
Kvo3p|483|mate|r1bqk2r/pp1pbppp/2p5/3BP1B1/8/2N2Q2/PPP2PPP/R3K2R b KQkq -|e7g5 f3f7
YftQw|483|mate|2r5/3R4/k4N2/p5pp/P3Pb2/3P3P/1P3PP1/6K1 w - -|f6h5 c8c1
q1Ocj|483|free|8/8/2B5/bK3k2/P7/8/7p/8 b - -|f5f4 b5a5
PLkMm|484|trade|8/8/8/2k3p1/2rpP1P1/3K2P1/N7/8 b - -|c4c3 a2c3
Qx43p|484|free|8/8/8/8/1R4pk/8/1p3K2/1r6 b - -|b1f1 f2f1
MIYBN|485|free|6k1/6pp/8/8/4R3/7P/1P1p1PP1/r2N2K1 w - -|g1f1 a1d1
piHAg|485|mate|r1b1k2r/pp3ppp/8/q3P3/2p1p2B/2P1P3/P4PPP/R2Q1RK1 b kq -|a5e5 d1d8
s7MBQ|485|trade|3r4/pp1r4/2ppkb2/4p3/1PP1Pp2/PN3P2/3R2P1/3R2K1 w - -|b3c5 d6c5
3J8gC|486|mate|2rq1rk1/2pb2pp/2Bp2n1/p4p2/2PQ4/1P6/PB3PPP/RN3RK1 b - -|d7c6 d4g7
gI7gR|486|free|8/p5p1/1p6/4q3/5P1p/1P5P/k5K1/8 b - -|a2b3 f4e5
FVXXB|487|free|2r4r/pp3pk1/1q3n2/4pP2/3pP3/3P3Q/PP5P/6RK b - -|g7f8 h3h8
IPxnh|487|mate|r1b1r1k1/1p3ppp/1qp5/p2p4/3PnP2/1PP2B1P/P5PK/RN2QR2 b - -|e4c3 e1e8
gIYo1|487|free|6k1/5pPp/5P2/7P/1pP5/1P1p4/r2N2bR/rBK5 b - -|g2f3 d2f3
nXp0A|489|mate|5rk1/1p5p/p5p1/3pp3/1N1P4/P1B1b3/1P2Q1PP/5q1K w - -|e2f1 f8f1
41iTw|490|mate|2r2b1k/1q2r1pp/p3PB2/1p3P2/2p3QP/P1Pp2R1/1P4P1/3R2K1 b - -|g7f6 g4g8
xGLFZ|490|mate|r3r1k1/pp3pp1/2p4p/3p1b1N/3q4/2Nn2Q1/PP1R1PPP/5RK1 b - -|d4c4 g3g7
6vPNC|491|mate|6k1/p4pp1/1p3q1p/1Q1P4/2P5/4P1Pb/3R3P/6K1 w - -|b5b2 f6f1
BdQeS|491|mate|1R4k1/5ppp/p1r1pnb1/8/P5P1/P2p3P/2P2K2/4R3 b - -|f6e8 b8e8
atmBC|492|free|1R6/4r1kp/3p1q2/2pP4/6P1/2Q3p1/1P4P1/6K1 w - -|b8g8 g7g8
hNlGi|493|free|8/1p3n2/p1p2P2/P1Pp2P1/1P1K1k2/5N2/8/8 w - -|f3e5 f7e5
HF4gF|494|free|2r2rk1/p2n1p1p/4pbpP/3p4/1p1P4/5Q2/1qPKNPP1/2R4R b - -|d7b6 f3f6
QzIZB|494|free|2Q5/5K1p/6p1/1N3n2/5k2/8/7P/8 w - -|b5d6 f5d6
zYrGM|494|trade|8/p2k2p1/1p2p3/2R1Pn2/4KPP1/P7/P7/8 b - -|b6c5 g4f5
YqpVh|495|free|6k1/2p1r2p/5npb/3p4/1B1P4/5qP1/4N2P/1R1QK2R w K -|b4e7 f3h1
yIuFH|495|mate|r2q1rk1/pp2n1pp/2n1N3/2p2P2/3p2Q1/3P4/PP3PPb/R1B2R1K b - -|d8d6 g4g7
7fc3M|497|free|6k1/ppp3p1/6rp/3r4/3P1P2/P1B3nq/1P4RP/3Q1RK1 b - -|g3e2 d1e2
Kbqaf|497|mate|1r5r/pPQ3p1/4q1k1/6B1/8/5p2/PPP2PP1/RN4K1 w - -|c7g3 e6e1
PosUL|497|free|8/6B1/8/3n3K/2k5/1p5P/8/8 b - -|d5f6 g7f6
cMBXW|497|free|8/5kB1/p3bp1P/1pPp1p1P/1P1P1K2/P7/8/8 w - -|h6h7 f7g7
iH2Ic|497|mate|r2q1rk1/p5b1/2p1b2p/3p3P/4P3/2N3Q1/PPP5/2KR2R1 b - -|d5d4 g3g7
utB72|497|free|8/1Pk5/3p4/N1rP1K1P/8/8/8/8 w - -|f5g6 c5a5
vGR2n|497|mate|r4rk1/1b1n1pp1/p3p2p/1p2P1q1/2pP1R2/P1P1Q3/1PBN2PP/R5K1 w - -|h2h4 g5g2
eUzKH|498|mate|r3r1k1/ppp2ppp/3p1b2/3P2B1/8/2N5/PPP2PPP/R2bR1K1 w - -|g5f6 e8e1
BXLcJ|499|free|r4rk1/1b1p1pp1/p4q1B/1pp5/3nP3/3P2Q1/PPP1N1PP/R4RK1 w - -|f1f6 d4e2
yxV3g|499|mate|r7/p2p3p/1p1Pk3/4PR2/3KP3/Pb6/7P/8 b - -|a8c8 f5f6
8UQvO|503|mate|r1b2rk1/ppq1ppbp/2p3p1/8/3NP1n1/2N1B3/PPPQ1PPP/R4RK1 w - -|h2h3 c7h2
k8M4w|506|mate|8/8/8/2N4r/P2p2p1/1PP1k3/8/2R1K3 w - -|c3d4 h5h1
DCp6Q|508|trade|2k4r/1ppqb1pP/p1np4/5r1Q/P2P4/2N1B3/1P2BP1P/R4RK1 w - -|e2g4 f5h5
RXjlK|509|mate|r2q1rk1/1p1bbppp/p1p1pn2/3pP1N1/P1PP1P2/2NQB3/1P4PP/R4RK1 b - -|f6g4 d3h7
mnoxO|510|free|2kr1b1r/ppp1pppp/2n5/3n4/1P1PN1P1/4BP1P/1PP5/R2Q1K1R w - -|c2c3 d5e3
wJ5PO|510|free|2b5/8/2pk2Kp/p1p2n2/5P2/3B4/PP6/8 b - -|d6e6 d3f5
Df9yA|511|free|8/3R1p1p/1p3kp1/8/1P2B3/6KP/P2r1nP1/8 w - -|d7d2 f2e4
Z2aaM|511|mate|5k2/p2R1p2/5P2/3p4/1P6/r7/5PK1/8 b - -|a3a6 d7d8
zqAnC|512|mate|8/8/5k1p/5P1K/6PN/8/7r/8 w - -|h5h6 h2h4
0Bv81|514|free|8/7p/5pk1/1pp3p1/8/7Q/1P3PPP/r2rN1K1 w - -|g2g4 d1e1
VQNb6|516|free|r2q1k2/ppp3pp/3p1n2/3P4/2P1Q3/8/PP1B2PP/R5K1 w - -|d2g5 f6e4
xMyBd|517|trade|rnbk3r/ppNp1pbp/8/4n3/2BqP3/3PBQ2/PPP3PP/R4RK1 w - -|e3d4 e5f3
NtdeP|521|free|3R4/8/7p/3b4/7P/3k1pP1/3p1K2/8 b - -|d2d1q d8d5
E6Xgo|522|trade|8/4q3/2p1rkp1/1pP1bp2/1P5P/5QP1/4R1K1/4R3 w - -|f3f4 e5f4
QQGPf|522|trade|5r1k/1pp3p1/1p1p3p/8/2BnRr2/7P/PP2RPP1/6K1 w - -|e4f4 d4e2
dfioC|522|trade|2r5/6pp/1p2k3/B2np3/p1P1p3/4P3/P3KPPP/2R5 b - -|b6a5 c4d5
vt8Ed|523|mate|r3k2r/ppp2Npp/2n2q2/2b1p3/6b1/5BP1/PPPP1P1P/RNBQK2R w KQkq -|f3g4 f6f2
dcV0R|524|mate|8/p4rkp/b5p1/3pR3/q2R4/4Q3/PP4PP/6K1 w - -|d4a4 f7f1
7eHfI|528|mate|r4rBk/ppp2pp1/2n1bq2/3p4/3P4/2PQPNP1/P4PP1/R3K2R b KQ -|h8g8 d3h7
x2N2r|530|trade|1k1r1r2/p1p2ppp/PpNp4/1P6/8/4P3/6PP/2R3K1 b - -|b8a8 c6d8
3Fdjj|532|mate|r6r/p3kpp1/2B1p3/2p5/1q6/1P3QB1/P4PPP/3nR1K1 w - -|c6a8 b4e1
Ees1a|532|free|6R1/pk5N/8/8/8/1p5K/8/8 w - -|g8b8 b7b8
iZgRl|532|free|8/8/4p1PQ/4Pn2/5p2/P3k3/8/2K5 w - -|g6g7 f5h6
d6N5x|533|mate|6rk/7p/2q1p3/4Rp2/2p1Np2/7P/P1P1NPP1/3Q2K1 w - -|e4f6 c6g2
dQWGR|533|free|8/8/P4k2/R6P/r7/3K4/8/8 w - -|a6a7 a4a5
w9T5C|533|free|8/2k5/2p5/1p6/p5p1/P3n3/1P4N1/1K6 b - -|c7d6 g2e3
c8X20|534|free|6k1/p1p3rp/2p2p2/2Np4/5P1n/1PP2R2/P5P1/4R1K1 w - -|g2g3 h4f3
jsG4i|534|mate|3Rr3/pk2P1b1/5q2/6N1/1N3Pb1/8/1P4P1/2K1R3 w - -|d8e8 f6b2
TJ2oD|535|mate|r1b4k/pp3p2/4pNrQ/4q3/P1B5/6R1/1P3PPP/R5K1 b - -|g6h6 g3g8
TRFbS|536|mate|3q1rk1/p4pR1/1p1bp3/2r4n/3Q3P/1P1PP3/PB1N1P2/R6K b - -|h5g7 d4g7
23Kgk|537|free|3r3k/p1q3pp/1p1PN3/1r3p2/4p3/4R1P1/1n3PBP/3R2K1 w - -|e6c7 b2d1
AN6Id|537|free|8/8/1p3K2/1P6/1k6/2N5/8/8 w - -|f6e5 b4c3
fiZId|537|trade|8/1p2Qrk1/p6p/P2P2p1/6P1/8/5P2/6K1 w - -|d5d6 f7e7
dUqnC|538|free|8/8/4p3/2K1k1r1/7R/7p/8/8 b - -|g5h5 h4h5
6ejYu|539|mate|8/R2K1pkp/6p1/1P4b1/8/6P1/P3R2P/3r4 w - -|d7e8 d1d8
vNMF9|540|trade|r5k1/pp2bppp/1q2pn2/8/P1BB4/4P3/P3QPPP/3R2K1 b - -|a8d8 d4b6
wxSW6|540|trade|8/2k2p1p/3r2p1/p7/3p1B2/3K4/P4PPP/8 b - -|c7c6 f4d6
Un9XM|542|mate|r4rk1/3qbppp/2n1bB2/1pp3N1/8/PP2P3/2QP1PPP/R3KB1R b KQ -|e7f6 c2h7
5eFZi|544|mate|r1b3k1/pp3p1p/2p2np1/8/2P4q/2N2P2/PRQ3PP/3Rr1K1 w - -|d1e1 h4e1
YnM69|544|fork|8/2b5/8/p2p1k1p/P2N4/2P2KP1/8/8 b - -|f5g5 d4e6 g5f6 e6c7
heho9|545|trade|4k3/4r3/p7/1p4K1/2pQ1p2/P1P2P2/1P6/8 w - -|d4e4 e7e4
RbIjc|548|trade|5rk1/p4pq1/4pRp1/3nP3/3Q2P1/6K1/PP6/7R w - -|d4e4 d5f6
ALvWv|550|free|1r3rk1/pb3ppp/2n1p3/1pp1P1B1/8/6P1/PPP2PBP/3R1RK1 w - -|g5e7 c6e7
NnBpe|550|mate|5bk1/1b3pp1/7p/p1pq4/2pr4/P3B1NP/1PP3P1/2Q1R2K w - -|e3d4 d5g2
QrP54|550|free|7r/1p1q1pk1/p3p1p1/3pP3/1P1P1r2/n2Q3N/6P1/4RK1R w - -|h3f4 h8h1
Kqw0T|552|mate|2r1R1k1/3Q1p1p/p5pP/1p6/8/8/P1qB1PP1/6K1 b - -|c8e8 d7e8
8lXFK|553|free|2rr2k1/pBb2ppp/4p3/P7/1P3B2/6P1/4PP1P/1R4K1 b - -|c8b8 f4c7
FDqdZ|553|mate|2kr1bnr/pppnq1pp/8/8/2Q2B2/5N2/PPP2KPP/RN5R b - -|g8f6 c4c7
ccMJC|553|trade|2r5/P1N5/6k1/8/5p2/1KP5/8/8 w - -|a7a8q c8a8
qxCs2|553|fork|2k5/1Rn2p1p/4p3/3p2p1/3K2P1/1P5P/8/8 w - -|b7a7 c7b5 d4c5 b5a7
0tUGB|554|trade|r1bq1rk1/ppp1Bppp/4p3/3n4/5Q2/2NR3P/PPP2PP1/2K3NR b - -|d5f4 d3d8
jFmnv|554|mate|1rbq1rk1/3n1pbp/p2p1n1B/2pPp1Qp/1pP1P1P1/2N2P2/PP6/2KR1BNR b - -|f6g4 g5g7
tMawJ|554|mate|r1b2rk1/pp2qppp/2p5/3p2N1/3Pn3/2PQ4/P4PPP/R1B1R1K1 b - -|e4c5 d3h7
V9myB|555|fork|8/5ppp/b7/p4k2/2P5/5PK1/P5PP/3N4 b - -|a6c4 d1e3 f5e6 e3c4
ng25k|557|free|1r1q2r1/6bp/p2QBkp1/8/3p1P2/3P2P1/PP5P/2K1R2R w - -|e6g8 d8d6
6b8ok|559|free|1k4r1/1p2r2p/8/3pn1N1/p4pP1/P1P4P/1P1R4/1K2R3 w - -|g5f3 e5f3
xyAxc|559|mate|r3r1k1/pb3pb1/1p4pp/2pqn3/P6B/2PP1N1P/1P1N1PP1/R2QR1K1 w - -|f3e5 d5g2
nCJz1|560|free|6k1/5p2/4p1p1/4Q2p/5P2/P3K1P1/3r3P/5r2 b - -|f1e1 e3d2
qQIv2|561|mate|2rq1rk1/1p2bppp/2n1pn2/6P1/8/1PQ2B1P/1BPP1P2/2KR3R b - -|f6d5 c3g7
rXle3|562|free|r5k1/1Q2b3/p3pp1B/6p1/7q/2N4P/PP3PP1/6K1 b - -|a8d8 b7e7
Bibct|563|free|8/7k/7p/5Kp1/2N2pP1/b7/6P1/8 b - -|h7g7 c4a3
RisrT|563|free|k4rq1/1p2b3/p3B3/4Q3/3P4/2P2R1P/P3KP2/6r1 b - -|g1e1 e2e1
fVxvX|563|free|2r4r/p3kbp1/1p1R3p/4Np2/8/PPN1P2P/2P1K3/7R b - -|e7d6 e5f7
AZKQW|564|free|8/6k1/2b2p2/1p1pn2P/3n1Qp1/P2B2B1/1P3KP1/8 w - -|f4c1 e5d3
p9GbW|564|mate|r2n3Q/1p1Bkpr1/3R4/P1p1p3/2q5/8/6PP/5R1K w - -|h8g7 c4f1
OMKzp|565|trade|7r/1P1N4/5p2/8/8/4kp2/2P5/1KN5 w - -|b7b8q h8b8
Y2Q4A|565|free|4R3/1k2P1pp/8/1P1p4/8/8/4r2P/6K1 w - -|e8b8 b7b8
ejWrk|565|fork|4r3/pppk4/2p5/4n1pp/4P3/2PPN1P1/PP3R1P/2K5 w - -|d3d4 e5d3 c1d2 d3f2
RvLo9|567|trade|4r1k1/1pp3pp/5q2/p2p4/3nr3/P6P/1P1Q1PP1/3RRBK1 b - -|d4f3 g2f3
eircV|567|trade|4rq1k/ppp4p/3p2p1/3P4/5bQ1/2N1nP2/PPP3PP/1K1RR3 w - -|d1d3 e3g4
fwAUF|567|mate|r3r1k1/2p2ppp/pp3n2/2q2NB1/b3P3/5PQ1/PPP3PP/2KR3R w - -|g5f6 c5c2
oTamh|567|trade|8/P1N2ppk/1K6/8/2P4p/8/r7/8 w - -|a7a8q a2a8
ZPEgc|568|free|3r2k1/pp4pp/2p2n2/5p2/1PnB4/P5PB/4KP1P/3R4 b - -|g7g6 d4f6
20c3r|569|free|6k1/8/3p2p1/3bqpPp/8/4QB2/7P/6BK b - -|e5e3 f3d5
57QrV|569|mate|8/5p2/p3p3/1pp1Pp2/5N1k/1P3K2/P6R/4r3 b - -|h4g5 h2h5
P5EaR|571|mate|r2r2k1/2R3p1/2Q2q1p/3pp3/1B3P2/P7/1b4PP/5R1K w - -|f4e5 f6f1
VzRZg|571|mate|3rk2r/5ppp/1qp1b3/p3p3/P3P3/Q1P1n3/1P4PP/RNB1KR2 w Qk -|c1e3 b6e3
bdcZR|571|free|5R2/8/5n2/8/4pk2/5r2/4K3/8 b - -|e4e3 f8f6
4QxyG|572|mate|2R1k3/p2r2pp/1p2ppb1/3n4/5P1N/BP3PK1/P6P/8 b - -|e8f7 c8f8
WxeZE|573|mate|r1bqk1nr/p1pnppbp/1p1p4/7Q/2BPP3/2P5/PP3PP1/RNB1K1NR b KQkq -|g8f6 h5f7
r28uz|573|free|4r1k1/5ppp/p1p3n1/2b3P1/2N2P2/3rB2P/1P2R2K/4R3 b - -|g6h4 e3c5
xb7zJ|573|mate|r3qrk1/2p2pp1/5b1p/p1p1p3/4Q3/1P1B3P/P1P2PP1/R4RK1 b - -|a8d8 e4h7
Dhwfj|574|fork|5k2/ppq3pp/8/3p1b2/1PpN2pP/2PnP1P1/P7/R4NKR b - -|f5e4 d4e6 f8e7 e6c7
mJJdr|574|mate|2b2rk1/r4ppp/1qp2b2/3p4/1P1N1p2/2PQ4/1KB2PPP/4R2R b - -|c6c5 d3h7
zPiyC|575|trade|8/PK6/6pk/1R6/1P6/5p2/8/r7 w - -|a7a8q a1a8
9MT3p|576|free|rr4k1/5ppp/8/P6n/1n1NP3/4KP2/6PP/RR6 b - -|b4c2 d4c2
LjEWY|577|mate|r3qrk1/1ppn1pB1/p1bp1bp1/6N1/2B1PnPQ/2N4P/PPP2P2/R3R1K1 b - -|f6g5 h4h8
DmDch|578|free|3rkbnr/pp4pp/2p2pb1/7B/8/2Pn1NN1/PP2KPPP/R1B4R b k -|d3f4 c1f4
IXyqT|578|trade|8/p1p1kp2/5q2/2b5/P3b3/1P5P/3P2QP/5R1K w - -|f1f6 e4g2
Jh4lU|578|free|4r1k1/2p3pp/3p4/p2P4/2P1bN2/1PQ5/PR2Kpr1/8 b - -|f2f1q e2f1
OzBQR|578|free|1kr5/1p6/p4np1/4p3/1N4b1/1P2B3/1P3PPP/2R3K1 w - -|e3a7 b8a7
b43fN|579|fork|8/8/5p2/4nkpp/6b1/B5P1/5K2/R7 w - -|a3b2 e5d3 f2e3 d3b2
dKAlG|579|mate|3r1r1k/pQ4Rp/6p1/4p3/8/6pP/6P1/1R3q1K w - -|b1f1 f8f1
CJW0k|580|free|r3r1k1/pb1N2bp/1qp3p1/3n1p2/2Q5/8/PPPP1PPP/RNB1R1K1 w - -|d7b6 e8e1
LQl30|580|trade|3r4/4k1p1/3p1p1p/npr1pP2/pR2P3/P3B1P1/6KP/4R3 b - -|a5c6 e3c5
dYB93|580|fork|8/pp6/2n2k1p/2p5/5P2/8/1P2R1KP/8 w - -|g2f3 c6d4 f3e4 d4e2
kCN44|580|trade|4k2r/1p3ppp/4p1n1/4P3/5P2/3rBKPN/P1q4P/RN2bB2 b k -|c2f2 h3f2
5pqnq|581|free|rnbqkb1r/pp4pp/2pn1p2/8/4N3/4PNPP/PPPB1P2/R2QKB1R w KQkq -|d2c3 d6e4
ICvJS|581|trade|3rk2r/3qnpb1/2p3pp/pN6/2BpPP2/3Q3P/PPP3P1/R2R2K1 w k -|b5c3 d4c3
UVE7L|581|trade|8/8/3pRp2/2pP1k2/P2np1p1/8/2P1KP1P/8 w - -|e2d1 d4e6
j3aL7|581|fork|8/1p6/k7/n1K5/8/8/p7/7R w - -|h1a1 a5b3 c5b4 b3a1
rgwOG|581|free|r2kr3/pp3ppp/3b4/2pN4/2P2Pb1/P5PN/1P4BP/2K4R b - -|e8e1 h1e1
HzVvH|582|trade|8/5kp1/p3p3/b2p2BP/3P1pP1/Pp6/3R1PK1/8 w - -|g5f4 a5d2
Ov1s4|582|free|8/4kn2/1q1pNp2/1p1PpPp1/2p1P1P1/2P4r/R4QK1/8 b - -|h3h2 g2h2
cdA0d|582|free|3r2k1/pp1q1ppp/4p3/4P3/2rb1P2/3QB3/PP4PP/3R1RK1 w - -|d3c4 d4e3
9crme|583|free|3qkbnr/1pr3pp/8/1N1Q1b2/8/8/PPP1PPPP/R3KB1R b KQk -|d8d5 b5c7
ITtyg|583|mate|8/p5b1/1p1k2p1/1P1p4/P2p1PPB/3P2K1/8/8 b - -|d6c5 h4e7
XUx7y|583|mate|2r2rk1/pp3pbp/1q1p1np1/3NpP2/4P2Q/3B1n1R/PPP3PP/R1B3K1 w - -|g1h1 b6g1
lAGC2|583|free|2b1Rr1k/6pp/5Q2/8/8/1p4PP/7K/8 b - -|g7f6 e8f8
rljOV|583|free|r1b1k1nr/ppp1qp2/2n1p2B/3pP3/3P2Q1/8/PPP2PP1/RN2KB1R b KQkq -|h8h6 g4g8
wE67H|583|mate|6k1/5p2/p3p3/3pP3/8/4q2r/5bP1/3Q1R1K w - -|g2h3 e3h3
Juufk|584|trade|rr4k1/4qpp1/2Nb1nbp/pQ1p4/B7/P3PPP1/1P5P/R1B1R1K1 b - -|b8b5 c6e7
xst5M|584|mate|rnbqkbnr/p1ppp3/1p5p/6p1/3P1p2/4P1B1/PPPN1PPP/R2QKBNR b KQkq -|f4g3 d1h5
sM99w|585|free|2r3k1/6p1/1b5p/pq2Bp2/1p2QP2/P5P1/1P2R1KP/5R2 w - -|e4f5 b5e2
tUOlO|585|free|8/p7/1p6/1P2pkP1/P5R1/6K1/7r/8 b - -|h2g2 g3g2
0skEg|586|free|8/8/3k2Np/1p1p3P/2p4r/2P1K3/8/8 b - -|d6c5 g6h4
HFDfd|586|trade|2k5/pp6/5p2/3p3p/2pP1P1P/5PP1/Pq1RK3/5N2 b - -|c4c3 d2b2
QMYk9|586|mate|r2qkb1r/1ppnn1pp/p2N1pb1/8/2N1P3/2PB1P2/PPQ3PP/R1B2RK1 b kq -|c7d6 c4d6
XT8DO|586|mate|6r1/pppkNpPp/4b3/8/2p5/8/PPP2PPP/RN1rR1K1 w - -|e7c6 d1e1
eAaaq|587|mate|r2q1rk1/1b1nbppp/p1p1p3/1p1nP1N1/P1pP4/5NP1/1PQ2PBP/R1BR2K1 b - -|h7h6 c2h7
17VOr|588|mate|rnbqkb1r/pp1p1ppp/8/2pQP3/2B5/8/PPP2PPP/R1B1K1NR b KQkq -|f8e7 d5f7
FpwsY|588|free|5rk1/pp3pp1/2p3p1/2Bpr1Nn/8/5Q1P/Pq3PP1/R3R1K1 w - -|e1e5 b2a1
shQ1J|588|mate|2rq1rk1/pb3ppp/1p2pb2/8/3P4/3Q1N2/PPB2PPP/R4RK1 b - -|b7f3 d3h7
XhKrb|589|trade|r4rk1/p1p1Rppp/1pR5/2nP4/8/1Q3BP1/PP3P1P/2q3K1 w - -|g1g2 c5b3
jO7f8|590|trade|8/1k6/2p5/1p1b2p1/4r3/P2K3p/1P5R/4B3 b - -|e4h4 e1h4
jrHKr|590|free|5rk1/2p2q1p/p5p1/2pP1b2/1pP1Q3/7P/PPB3P1/5RK1 w - -|e4f4 f5c2
rNXCH|590|mate|r1b2rB1/p1q1bpk1/4p1p1/1p1pP1N1/2p2P1Q/2P5/PP3PPP/R4RK1 b - -|e7g5 h4h7
5zE45|591|trade|3r2k1/p4pp1/3rp3/3n3p/5P1q/1P2QNRP/P4PK1/3R4 w - -|f3h4 d5e3
680Og|591|trade|6k1/2P2pbp/B1r3p1/8/4p3/2n3PP/5P2/2R3K1 w - -|c7c8q c6c8
8QdTy|591|free|r3kbnr/5ppp/2n5/pBP1pb2/4p3/5N2/P2N1PPP/R1B1K2R b KQkq -|e4f3 b5c6
OOhwh|591|fork|8/5k2/5P1p/1p1pK2P/1n6/8/p7/R7 w - -|e5d4 b4c2 d4c3 c2a1
k1WIE|591|free|8/P1k5/1R6/3pp3/8/2P4P/r5PK/8 w - -|b6a6 a2a6
zIT7D|591|free|rn1q4/4nk2/p2p3b/1ppPp2P/2P1PpN1/1P6/PB3PP1/R4RK1 b - -|d8g8 g4h6
2ZPxG|592|fork|2b5/5p2/2p1k1p1/3pP1P1/NK1P4/8/8/8 b - -|c8a6 a4c5 e6f5 c5a6
9qoFy|592|free|8/8/8/4Bp1p/5P1P/1k6/p1bK4/8 b - -|b3c4 d2c2
gk5wO|592|mate|r5r1/p2p3k/b1qNp2p/4Pp2/2pR1Q2/2P5/PP4PP/3R2K1 w - -|d6f7 c6g2
17mJ2|593|mate|r2qkb1r/1pp2Bpp/p1np1n2/8/3pP3/1Q3b2/PPP2PPP/RNB1R1K1 b kq -|e8e7 b3e6
4G392|593|free|8/1k6/6p1/BP1K1p1p/P2P3P/6P1/4p3/3r4 b - -|d1d2 a5d2
NBTmz|593|fork|8/p7/1p2n3/5k1p/1P3P1P/P1R5/2K5/8 w - -|c3f3 e6d4 c2d3 d4f3
NbKkk|593|fork|r5k1/7p/3r3b/3P4/1p2NP2/1P6/P4RB1/6K1 b - -|d6d7 e4f6 g8h8 f6d7
gKdAT|593|trade|2r5/p4kpp/1p3p2/3p4/P1rP4/2nNPP2/2RK2PP/2R5 b - -|c3e4 f3e4
to13H|593|free|8/3R3p/1K3B2/7k/5n2/7P/8/8 w - -|d7d5 f4d5
woDew|593|free|r5k1/pp1b2pp/1qnNpr2/2b1N3/3p4/7P/PPP1QPP1/R1B2RK1 b - -|c5d6 e5d7
4LeBX|594|free|r3k2r/1p3ppp/2pqpn2/2Bn4/p7/1PQ3N1/P5PP/1K1R1B1R w kq -|c5d6 d5c3
M48SL|594|free|r4rk1/pp2bppp/3p4/3PnN2/2q3n1/8/PPP3PP/R1B1QR1K b - -|c4d5 f5e7
ZIM9h|594|mate|r3k2r/5ppp/p1b1pn2/1p1q4/3Q4/2P2N2/PP2BPPP/R4RK1 w kq -|f3e5 d5g2
sT3px|594|trade|4r3/1P1K1k2/3Bp3/4Pp2/5P1p/8/8/8 w - -|b7b8q e8b8
wJ0vv|594|free|N4k2/5p2/8/5p2/5b1P/7P/p3R3/Rr5K w - -|h1g2 b1a1
JFH6E|595|fork|6k1/6b1/p3n3/1pp1P3/3p2P1/3P4/PPP1R3/5K2 w - -|f1g2 e6f4 g2f3 f4e2
EWM3E|597|trade|8/8/7K/6R1/4kn1p/8/8/8 w - -|g5h5 f4h5
IlpOO|597|trade|5rk1/pr3ppp/1p3n2/4NPq1/3P4/4nN1P/P4QP1/1R3R1K b - -|f6e4 f3g5
LMBLP|597|free|8/8/8/2pk1n2/7p/4N3/5KP1/8 b - -|d5d4 e3f5
vM6OY|597|free|r3rnk1/pp2qppp/2p1b3/8/2BPp3/P3P3/1PQ1NPPP/R4RK1 w - -|c2e4 e6c4
XWyvy|598|free|r2r2k1/4qppp/8/2p1n2b/2Np4/P2B1P2/1P3QPP/1R1R3K w - -|d1e1 e5d3
xkgpi|598|mate|r1b2rk1/p1qpbppp/2p1p3/8/6Q1/2BB4/PPP2PPP/1R3RK1 b - -|f7f5 g4g7
zlblH|598|trade|r7/2pqnr1k/3p3p/1p3P1Q/p2PP3/2P4P/PPB1R2K/5R2 w - -|h5g6 e7g6
FKYcz|599|trade|5r2/2Bp2k1/r1bP1Rp1/1p2P2p/p2K4/P1R3P1/7P/8 w - -|c3f3 c6f3
XAmdF|599|trade|3r2k1/p4ppp/8/8/8/3nP1P1/PP2N1BP/2R1K3 w - -|e1f1 d3c1
bgvdR|599|mate|1r1q1Bk1/p1nbR2p/2p3p1/5p2/2P4Q/3B4/P4PPP/bN4K1 b - -|d8f8 h4h7
itH5g|599|trade|5rk1/6p1/p3p3/2q5/2b1P3/3Q1PP1/6KP/1R3R2 w - -|d3c3 c4f1
kEUTT|599|fork|5R2/8/2p5/p4p1p/2k3nP/P5P1/1P4K1/8 w - -|f8f5 g4e3 g2f2 e3f5
r1Gmz|599|mate|r2n3k/p4q1p/1pp1pN2/3bP2Q/5r2/1P1P2R1/PB4PP/R5K1 b - -|f7h5 g3g8
4B4Xx|602|free|6k1/6p1/3qpn1p/1p6/p1pPBQ2/P1P3P1/1P3KP1/8 w - -|f4d6 f6e4
VwsNY|603|fork|8/1p3k1p/2b2p2/4pP2/4P2P/2rB4/p2K4/3R4 b - -|c3b3 d3c4 f7e7 c4b3
JNBkL|604|trade|3r1rk1/Q1p1pp1p/2q3p1/4b3/2Bn4/1P2B2P/P4PP1/3R1RK1 b - -|d4f3 g2f3
esNlI|604|mates|2r3k1/p2qp1bp/3pN3/3Pn2P/8/1P5K/1BQ2R2/5R2 b - -|c8c2 f2f8 g7f8 f1f8
AO4hW|605|fork|r3k3/3R4/1p4pp/1P3p2/N2P1P1K/7P/8/8 b - -|e8d7 a4b6 d7c7 b6a8
JBuHn|605|skewer|6k1/6p1/2p4p/2P2p2/8/4P1P1/1B5r/1R3K2 w - -|b2a3 h2h1 f1e2 h1b1
fl265|606|free|r7/1p1n1pk1/p1pR1n1q/4pPp1/PPP1N1Pr/7P/2Q5/2K2B1R w - -|c2c3 f6e4
iLBBD|606|mate|rn2qrk1/1pp3pp/3pp3/3np1N1/P7/7Q/1BPP1PPP/R3R1K1 b - -|d5f4 h3h7
2i9U0|608|mates|7k/1B2r1pp/3B1p2/2p2b2/1b6/4P3/5PPP/R5K1 b - -|e7d7 a1a8 d7d8 a8d8
ZufCW|608|mate|3k4/5K1R/2p1P2p/3N2p1/5p2/8/4r3/8 b - -|f4f3 h7h8
t6Xau|608|free|8/p7/2N1k2p/7b/3rpP2/1P6/P3R1K1/8 b - -|h5e2 c6d4
fkae0|610|free|6k1/ppp2pp1/q5b1/8/1P4P1/2B5/P4PB1/3RR1K1 w - -|e1e2 a6e2
pvtpC|610|mate|rnbqr1k1/pp3p1p/2p3P1/5p2/3P1N1b/2PB1P2/PPQ3P1/R1B1K2R w KQ -|e1f1 e8e1
nzCJD|611|mates|2Q3k1/p4ppp/8/5b2/2n2Pn1/BKP1q3/P3NbPP/3R1B1R b - -|f5c8 d1d8 e3e8 d8e8
2nUfZ|612|fork|1r6/1p4k1/2p3p1/p3p1N1/1b2P2P/4P3/PPK1B3/8 b - -|b8d8 g5e6 g7f6 e6d8
6HqEG|612|mates|3r2k1/p4ppp/8/8/3R4/5Q2/P4PPP/2r3K1 w - -|f3d1 c1d1 d4d1 d8d1
3Wzfo|613|free|8/2p4p/2Nk2p1/P1p1p3/1bP5/1P4PP/8/6K1 w - -|a5a6 d6c6
JSdO1|613|trade|4K3/3P1R2/4k3/8/3r1p2/8/8/8 w - -|d7d8q d4d8
SGNrG|613|mate|6R1/5k2/3p3p/2r5/1p3p2/3PrP2/PP6/1K4R1 w - -|g1g6 e3e1
ZO6uw|613|fork|8/2r2k2/6p1/6P1/2PpN3/R2P1p2/4bK2/8 b - -|c7b7 e4d6 f7e6 d6b7
jB5HJ|613|free|8/8/4p3/3pPp2/3P1P1p/1k5P/N2nK3/8 w - -|e2d2 b3a2
7CAJZ|614|mate|8/8/4bpk1/8/4P1p1/2r2PK1/3R4/6R1 w - -|g3f4 c3f3
M9c9c|614|mate|4rk1r/3q2p1/p2P4/2p2RQ1/2B5/P6P/1P3P2/R5K1 b - -|d7f5 g5f5
3HNtF|615|skewer|8/p7/5k2/7R/1PPp1P2/3r4/P4K1p/8 w - -|h5h2 d3d2 f2f3 d2h2
k8Rjh|616|fork|5n2/5k2/1pK2P2/p1p1B1p1/2P5/1P6/P7/8 w - -|c6b6 f8d7 b6a5 d7e5
W9H5v|618|mates|8/6pk/P6p/4r3/1PR5/8/R3n1PK/8 w - -|a6a7 e5h5 c4h4 h5h4
MxGXT|620|trade|1k2qb1r/1pp3p1/p1p3p1/6B1/3rn2P/2N3Q1/PPP2P2/3R1RK1 w - -|d1d4 e4g3
bfuKk|620|fork|8/5ppk/b6p/8/4R3/7P/1P3PP1/2n1K3 w - -|e4b4 c1d3 e1d2 d3b4
fCzMQ|620|skewer|8/8/4kb2/2p2p1p/2P2P2/4KN1P/8/8 w - -|f3g1 f6d4 e3e2 d4g1
CRYuX|621|mate|k3r3/1pB5/1bN5/3p4/4r3/8/1PK5/R7 b - -|b6a7 a1a7
zBV1n|621|mate|r5rk/pppb1pqp/2n1p2p/3pP2Q/4P3/2PB1N2/PP3PPP/R3R1K1 w - -|e4d5 g7g2
0rtYl|622|mates|2r1r3/p7/3p4/5k2/8/1Q6/PP2R1PP/7K w - -|e2e8 c8c1 b3d1 c1d1 e8e1 d1e1
TFYoI|622|mates|r2qk3/pp2n2p/1b2Q3/8/1P6/2P5/P4rPP/RN3RK1 w q -|f1f2 d8d1 e6e1 d1e1
ilX5a|622|mate|r1b4R/pp4kp/5pp1/2b5/2B1P3/P7/1B3PPP/4K2R b K -|g7h8 b2f6
rmdrl|622|fork|8/3r4/2RPk3/2K2p2/1P2p2p/7P/6P1/8 w - -|c5d4 d7d6 d4c5 d6c6
cCbPc|623|fork|r1b3k1/pp4pp/4p3/2N5/2p5/P4n2/1P3P1P/1KR4R w - -|c1c4 f3d2 b1a2 d2c4
KuE1G|624|fork|8/5p1k/4p1pp/3p4/2nP3P/2P3P1/2R2PK1/8 w - -|f2f4 c4e3 g2f2 e3c2
RjVw0|624|skewer|1r2k3/pp4R1/6p1/7p/5K2/8/P7/8 b - -|b7b5 g7g8 e8d7 g8b8
TF1hx|624|fork|8/2p1k3/1p1p3b/1P1Ppp1p/2P4P/3K1PN1/5P2/8 b - -|f5f4 g3f5 e7f6 f5h6
a5Uky|624|mates|2R2N2/6p1/7k/4P2p/1P3P2/6bP/1r4P1/6K1 w - -|f8e6 b2b1 c8c1 b1c1
d5HKY|624|mate|1k1r1r2/1p2bpp1/p2p3p/1q2nP2/3Q2P1/1BR1B3/PPP4P/5RK1 b - -|e7f6 d4a7
pkCto|624|fork|2r3k1/pp4pp/5b2/3N4/2p5/2Pn4/PP4PP/R1B3K1 b - -|f6e5 d5e7 g8f7 e7c8
XJval|625|trade|8/6KP/1p6/2p5/2P5/1P3k2/6pr/6R1 w - -|h7h8q h2h8
6eOCh|627|fork|r7/1p6/p3Rbkp/5np1/8/2P4P/PP4P1/5R1K w - -|g2g4 f5g3 h1g1 g3f1
gZAOo|627|trade|3q2k1/p4rp1/b2b3p/2pB4/4P3/7P/P4rP1/R2Q2RK b - -|d8g5 d5f7
seF7r|628|mates|k2rr3/3q4/pPR5/1p3P2/1P4B1/2Q3Pp/5P1P/5K2 w - -|g4f3 d7d1 f3d1 d8d1 c3e1 d1e1
sJIAP|629|fork|r6k/6p1/p2N1p2/8/5P2/3bK3/6PP/R7 b - -|a8d8 d6f7 h8h7 f7d8
1uIDv|630|mate|8/P6p/2k1p3/3bQ3/1P1Pp3/2B1P3/1K2q3/8 w - -|b2a3 e2a2
pMJnZ|630|mate|2r2r1k/1bqnNppR/p7/1p6/4P3/1PN2Q2/1PP2PPP/2K4R b - -|h8h7 f3h3
2AeHi|631|mates|5r2/1kp1R3/p3B3/1pP5/1P2n1P1/P5K1/8/8 w - -|g3h4 f8h8 e7h7 h8h7
eL7X7|631|mates|rnbqkbnr/pp2p1p1/2p4p/4Bp2/3Pp3/2N4N/PPP2PPP/R2QKB1R b KQkq -|b8d7 d1h5 g7g6 h5g6
oKUsR|631|trade|5rk1/pp1q2p1/2np3p/2p1p3/4P1PP/P1PP3K/1P3r1N/2RQ1R2 b - -|f8f3 h2f3
VJHaV|632|mate|2k3r1/1pp5/7r/p3N3/3PP2p/P4R1b/1Pn4K/6R1 b - -|g8g1 f3f8
ia94z|632|mates|r6Q/p3kp2/2ppb2p/q3p3/4P3/2b5/PPP2PPP/1K1R1B1R w - -|h8a8 a5a2 b1c1 a2b2
qY10x|632|fork|8/8/4kp1p/8/N4KP1/5P2/4b3/8 b - -|e2d3 a4c5 e6f7 c5d3
26WvB|633|free|6k1/1p3rpp/4b3/NB1p4/3P4/2P1b1P1/1P4K1/5R2 b - -|e6h3 g2h3
aiRBm|633|fork|8/p2k1pb1/2pp4/4nPB1/6p1/2P5/PP6/4R1K1 w - -|g1f2 e5d3 f2f1 d3e1
z7COb|633|free|5r1k/pR3pp1/8/3N4/1PP1b1P1/2Rn2K1/7P/4r3 b - -|e1e3 d5e3
9xllz|634|trade|4Q3/3N1ppk/p3rq1p/1r1b4/1P6/8/5PPP/R3R1K1 b - -|e6e8 d7f6
PcUhW|634|mate|1r1q1rk1/1bb2ppp/p1n1pN2/1ppnP1N1/8/2P3P1/PPQ2PBP/R1B1R1K1 b - -|g7f6 c2h7
YMVWP|634|mates|8/p2q2p1/P2p2pk/2pNn1b1/2P1P3/6Pp/7P/5QKB b - -|d7a4 f1h3 g5h4 h3h4
8lQ0L|635|trade|5rr1/1pk5/p2p1p1p/3PpB2/4P3/2N1K2n/PPP3R1/R7 w - -|a1g1 h3g1
A6w8a|635|skewer|8/8/6k1/5R2/6KP/8/6r1/8 w - -|g4f4 g2f2 f4e3 f2f5
NB9Yy|636|fork|2b3k1/5pp1/2N4p/p7/8/3P1BP1/2K2n1P/8 b - -|a5a4 c6e7 g8f8 e7c8
RBS4n|636|fork|rn3b1r/pp2pkp1/2p1bnBp/7q/3P4/5N2/PPPB1PPP/R2QK2R b KQ -|h5g6 f3e5 f7g8 e5g6
ZJkR6|637|mate|r1b3k1/1p1r1pp1/p1n1N2p/3pP2Q/5P2/3Bq3/PPP3PP/R4K1R b - -|f7e6 h5e8
h26Iw|637|trade|r1b1q1k1/ppp3pp/2pb1r2/8/3Pp1N1/8/PPP1QPPP/RN3RK1 b - -|e8h5 g4f6
jhhNq|637|mate|rnb2rk1/ppp3b1/4pq2/3p2N1/6P1/3BBn1P/PPP1QP2/1K1R3R w - -|g5f3 f6b2
pyeBa|637|mate|r2qkbnr/4pppp/p7/nN6/Q1BP4/5P2/PP3P1P/R1B1K2R b KQkq -|a5c4 b5d6
B2EDb|638|mates|2rR2k1/5p2/p3pBp1/1p2P2p/4b3/P1r5/5PPP/3R2K1 b - -|c8d8 d1d8 g8h7 d8h8
jqn27|638|trade|8/8/R3p3/3pP2P/3b1K2/1k4P1/p5P1/8 b - -|a2a1q a6a1
mSnGN|640|free|r1bq1rk1/1pp1np2/1p1p2pp/4pP2/4P1QN/P2P2P1/1PP3BP/R1B2RK1 w - -|f5f6 c8g4
nvUHX|640|skewer|8/8/8/4pB2/8/k3r2P/p1P3P1/R1K5 w - -|f5e6 e3e1 c1d2 e1a1
UlT0N|641|mate|4k2r/1pB1ppbp/r7/p7/8/1P3N2/b1P2PPP/2KR3R b k -|a6c6 d1d8
3y51I|642|mate|r1b1kb1r/1pqp1ppp/p3pn2/8/2PNP1n1/1P1BB3/P4PPP/RN1Q1RK1 w kq -|e3d2 c7h2
4NEZP|642|fork|8/5p1p/6p1/2P1k3/1n6/5P2/p4KPP/R7 w - -|f2e3 b4c2 e3e2 c2a1
4RTAV|642|fork|8/pnP5/8/1k3K1p/8/6P1/7P/8 w - -|c7c8q b7d6 f5e5 d6c8
7A6DC|642|mates|2kQ4/ppp2p1p/2q1b3/r3n1p1/4P3/P1N2P2/1PPB2PP/2KR4 b - -|c8d8 d2g5 d8e8 d1d8
AGvBR|642|trade|r5k1/pp2pr1p/6p1/2qBQ3/6P1/2Pb1P2/PP5P/2K4R b - -|d3c4 d5f7
Is8TD|642|trade|1r3r1k/pp2PB1p/3p2p1/2p5/8/2P2R1P/P5P1/7K b - -|f8e8 f7e8
a2gU6|642|mates|7k/1R5p/1p4pP/p4rP1/3r4/KP6/8/8 b - -|d4d6 b7b8 d6d8 b8d8 f5f8 d8f8
oMTYB|642|mates|1r2r1k1/4qpp1/2bppb1p/1pp5/2P5/1P1Q1NP1/2B2P1P/1R1R2K1 b - -|b5c4 d3h7 g8f8 h7h8
tIY2q|643|fork|8/8/p1r3kp/2p2p2/1pNn1P2/1P5P/R1P2K2/8 b - -|d4b5 c4e5 g6h5 e5c6
ZkWYH|645|free|3r2k1/5pp1/1r1q2bp/8/8/1P5P/P2Q2PN/R3R1K1 w - -|e1e8 d8e8
nri4R|645|fork|6k1/1p6/1p3ppp/2pRrN2/1P4P1/5PK1/1P5P/8 b - -|e5d5 f5e7 g8f7 e7d5
q1Cww|645|skewer|8/8/P4k2/3Bp3/3bP3/1K5R/8/r7 b - -|a1a6 h3h6 f6e7 h6a6
AsnuH|646|mates|6k1/5pp1/p3p2p/2b1P2R/BP6/8/P1Pr2bP/6RK w - -|g1g2 d2d1 g2g1 d1g1
c8aYL|646|fork|8/4kp2/7p/1n6/5PPP/8/2B3K1/8 w - -|g2f3 b5d4 f3e4 d4c2
4mOwb|648|mates|rn3rk1/pp3ppp/2q5/2bN4/5PN1/3B2P1/PP4P1/R1BQ1R1K w - -|g4e5 c6h6 d1h5 h6h5
lmf0A|648|free|8/1p2B3/1P1Pk3/5p1p/3K1PpP/5bP1/8/8 w - -|e7f6 e6f6
xpNpu|648|free|8/3K1k2/4N3/3B1r2/8/8/8/8 w - -|e6d4 f5d5
A2ZQi|649|fork|8/p1p5/1p1p4/k2Pn3/2P2R2/8/P3Kp2/8 w - -|e2f2 e5d3 f2f3 d3f4
8J3l4|650|fork|1k2r3/p7/1p5p/4P3/3n2B1/P7/2P5/K4R2 w - -|f1e1 d4c2 a1b2 c2e1
yCh2u|650|free|2b3k1/5pp1/1q2p2p/6r1/P1Q1B3/7P/2P2PP1/3R2K1 w - -|c4b4 b6b4
Kfm27|651|mate|2r1r1k1/7p/p3p1p1/4N3/1Bp1bP2/P2p2Q1/1q4PP/R2R3K w - -|g3e3 b2g2
A1S3o|652|fork|8/3bk2p/3n2p1/3P4/3K1P2/8/7P/R7 w - -|a1a7 d6b5 d4c5 b5a7
BCkrA|652|fork|1N2k2r/6pp/p2B1p2/3pPp2/3n1P2/6P1/P6P/5RK1 w k -|f1c1 d4e2 g1f2 e2c1
MhA1J|652|trade|5r1r/pp1n2p1/2p3k1/4q2p/1b1PP1b1/1PN1Q1P1/P1PB1p2/R4K1R b - -|e5b5 c3b5
NENY6|652|free|r4rk1/ppp2ppp/6n1/3p4/3P1Bb1/2PB4/PP3PPP/R3R1K1 w - -|h2h3 g6f4
6BlPI|654|fork|8/6pp/5k2/4p3/8/3pK2P/2rN1PP1/8 b - -|c2c3 d2e4 f6e7 e4c3
TI9MI|654|free|1R6/1P3p1k/8/6p1/7p/7P/1r4P1/6K1 w - -|b8h8 h7h8
1XNzR|655|mate|4kr2/1p4R1/7p/8/2pB4/2P2n1P/Pr6/3R3K w - -|d4c5 b2h2
B8Ufr|655|mates|r5k1/1p4p1/2p3qp/p1NpQ3/3PRr2/8/PP3PPP/1R4K1 w - -|e4f4 g6b1 e5e1 b1e1
htmVN|655|trade|r1b1r1k1/1pp2ppp/4p3/p2p4/1PPP3q/P3PP2/1B2KnPP/R2Q1B1R w - -|g2g3 f2d1
eiP51|656|trade|r3kb1r/pbq1pppp/1p1P1n2/n7/2B5/5Q2/P1P2PPP/1RB1K1NR w Kkq -|d6c7 b7f3
37KFA|658|free|4r1k1/8/p1b1p1p1/1p1pPr1p/8/1PP1RB2/P5PP/R5K1 b - -|d5d4 f3c6
ElXvH|658|fork|8/8/R1b2p2/3k4/6p1/4P3/5P1P/6K1 w - -|g1f1 c6b5 f1g2 b5a6
M9O42|658|mate|2r2r2/p1p2pkp/1p1p1qp1/3P3P/1P2nP2/2N5/P1PQ1P2/2KR3R w - -|c3e4 f6a1
WBx9e|658|mate|8/8/8/1Q6/8/PK6/2rrk3/8 b - -|e2d1 b5f1
jt0Ej|658|mate|r3k2r/pp2ppb1/2b5/q5p1/8/1QN1P1P1/PP4PP/3R1RK1 b kq -|a5e5 b3f7
2g3P1|659|fork|8/pp3p1p/3k4/4n3/4R3/8/P4P1P/6K1 w - -|e4h4 e5f3 g1g2 f3h4
Fyyzo|659|mates|3r3k/pp5r/8/2R3Rp/6p1/3P1pP1/PP3K1P/8 b - -|d8d3 c5c8 d3d8 c8d8
MwooG|659|mates|1rQn2k1/5ppp/8/pP2R3/P4q2/5B2/5PPP/2R3K1 w - -|c8b8 f4c1 f3d1 c1d1 e5e1 d1e1
oqO3s|659|mate|2k5/2P5/p1KP4/P6p/8/5P2/6p1/8 b - -|g2g1q d6d7
5GtQx|660|trade|3r2k1/p3qp1p/1p2b1p1/3P4/8/P5P1/4QPBP/3R2K1 b - -|e7a3 d5e6
703Wl|660|skewer|3k3r/R7/bp1Pp2p/3p4/6P1/3P4/P6P/7K b - -|a6d3 a7a8 d8d7 a8h8
JCbll|660|fork|r4rk1/p1p2p2/2N4p/5bp1/3b4/6BP/P4PP1/2R2RK1 b - -|d4b6 c6e7 g8h7 e7f5
wXNUy|660|trade|5rk1/pppq1rbn/3p2n1/3PpPp1/1PP3P1/5QNP/P1B4B/1R3RK1 w - -|f5g6 f7f3
q7Hns|661|mates|5rk1/p1p1RQ1p/5p1B/8/2p2P2/8/PPP2qPP/7K b - -|f8f7 e7e8 f7f8 e8f8
aDsI5|662|trade|8/8/6R1/2p2r1k/P5Pp/8/1P5K/2n5 b - g3|h5g6 g4f5
iyQlH|662|fork|6k1/6pp/2p5/3p2P1/1p1P1n1P/1q6/1PP5/2K1Q3 w - -|c2b3 f4d3 c1d1 d3e1
tLPaJ|662|mate|r1bqk1nr/pppnbpp1/7p/3Qp3/2B1P3/2N2N2/PPP2PPP/R1B1K2R b KQkq -|c7c6 d5f7
7qxEP|663|fork|8/8/2pk2r1/1p6/1P1b4/P2N2p1/K1P3R1/8 b - -|d6d5 d3f4 d5d6 f4g6
MDsCl|663|free|r2q1rk1/p1p3pp/b1p1np2/2bpP3/3N1P2/2P1BR2/PP4PP/RN1Q2K1 b - -|f6e5 d4e6
YRmmB|663|fork|6k1/2b2pp1/2p1p3/p1P4p/2N4P/1Pn3P1/P4P2/2B3K1 w - -|a2a3 c3e2 g1f1 e2c1
0Vj2A|664|trade|r3r1k1/pp4p1/2p4p/3p1pq1/3P1B2/2P2QPP/PPBn3K/4RR2 w - -|f4g5 d2f3
7LeB1|665|trade|r4r2/P2kb1p1/4p2p/3pP3/2pP2Pn/1PPb2KP/3N4/R1B3R1 b - -|f8f3 d2f3
DPwBx|666|mate|4B3/8/R5p1/5pkp/4pn2/1r4PP/5P2/5K2 b - -|f4h3 a6g6
fbt09|666|trade|8/5k2/1p2p3/p3P3/P3BP2/1P4rp/2P1K3/8 b - -|g3g2 e4g2
jLh8u|666|mate|r1b1kr2/pppp2Q1/1q6/4P3/8/8/PPPb3P/1K1R1R2 b q -|d2c3 g7f8
UJ24N|667|mate|r4R1k/ppq1b1p1/n7/2PB4/3P4/PP5P/1B2Q3/6K1 b - -|a8f8 e2h5
VPbNe|667|mates|r5k1/ppQ2ppp/5q2/3p4/3Pb3/8/PP3PPP/2R3K1 b - -|f6d4 c7c8 a8c8 c1c8
sfcWb|667|mates|3rr1k1/ppq2pp1/2p1R2p/8/1nN5/3B3P/PPQ2PP1/1K2R3 b - -|b4c2 e6e8 d8e8 e1e8
wcYEB|668|trade|6k1/8/4PRK1/6P1/8/8/1b2r1P1/8 w - -|g2g4 b2f6
LCK09|669|free|4r3/p2Rbkpp/2Q2p2/4p3/8/2N1B3/P1q2PPP/5RK1 w - -|c3d5 c2c6
Jn34b|670|free|8/2rk2pp/pn1q1p2/1p2p3/1P6/P1Q1P1PP/2R2PBK/8 w - -|c2d2 c7c3
TOvLb|670|fork|7k/ppn5/4r3/1P1p2B1/P1pb2P1/4R3/2B2K1P/8 b - -|e6e5 g5f6 h8g8 f6e5
8SFXt|671|skewer|1r4k1/p1p4p/4p1nB/1r6/8/2P2P2/P1P3P1/2KR3R w - -|d1d7 b5b1 c1d2 b1h1
Q5txU|671|fork|1r6/1Pk2ppp/2B1p3/1P1pP3/3n1P2/8/6PP/R5K1 w - -|a1c1 d4e2 g1f2 e2c1
m9ZA8|671|mates|r4k1r/1pb2ppp/p1nqp3/3p3n/3P4/1P2PBNP/PBR1QPP1/2R3K1 w - -|g3h5 d6h2 g1f1 h2h1
6UcZm|672|fork|5r1k/6bp/3r2p1/p2P1pN1/1p6/1B6/P4PPP/3R2K1 b - -|f8c8 g5f7 h8g8 f7d6
uUSap|672|trade|8/2PB4/bp1K1kpp/p4p2/8/6P1/7P/8 w - -|c7c8q a6c8
yhQA6|672|fork|6k1/2pbq1pp/p2p4/P2Pp3/1pN1Pn2/1P4Q1/1P3NPP/6K1 w - -|f2d3 f4e2 g1f1 e2g3
2Ts55|673|fork|8/2p5/2P5/3K2kp/6n1/8/8/2R5 w - -|c1f1 g4e3 d5e6 e3f1
BuNCQ|673|fork|8/5kp1/2p1Np1p/p1P5/8/Pr6/5KPP/5B2 b - -|f7e6 f1c4 e6e5 c4b3
DNC6D|673|fork|8/5p2/2p1p1k1/1p1nP3/2pP4/P3PK2/3B4/8 b - -|g6f5 e3e4 f5g6 e4d5
PGdxh|673|fork|4r1k1/pp3pbp/6p1/4n3/2P1P3/P3P2P/1P1R1P2/5RK1 w - -|b2b3 e5f3 g1g2 f3d2
QLrEG|673|skewer|8/p4pk1/6p1/3P2p1/4Q3/2b2P2/5P1q/4RK2 w - -|e1c1 h2h1 f1e2 h1c1
X0z2m|673|skewer|4R3/1p6/2pk1pp1/p2r3p/5K1P/6P1/PP3P2/8 b - -|d5d2 e8d8 d6e6 d8d2
ejKJS|673|fork|5r2/p6p/1b4k1/2r3p1/2P1ppN1/8/PB3PPP/R4K2 b - -|c5c4 g4e5 g6f5 e5c4
4Ho6i|674|trade|2r2r1k/p5p1/3p3p/4p3/1PP1q2n/5RP1/PB1NR2P/7K w - -|e2e4 h4f3
mb9He|674|mate|r1bq1rk1/ppp1npp1/2n5/4P1NQ/1b6/2N5/PPP2PPP/R1B1K2R b KQ -|e7g6 h5h7
orxl8|674|mate|rnRbk2r/5pp1/4p2n/p2pP1Np/qp1P3P/3Q4/1B3PP1/1N4K1 b kq -|e8g8 d3h7
ydgDE|674|free|2R5/3B1ppk/7p/5b2/2r5/6KP/6P1/8 b - -|c4c8 d7f5
8n2yj|675|mates|2r3k1/5ppp/4pq2/8/1Q6/1PR5/r4PPP/5RK1 b - -|c8c3 b4b8 c3c8 b8c8 f6d8 c8d8
E0SAX|675|fork|8/1b3kp1/2p2p1p/1p1p1N2/1P1PpP2/2P3PP/3K4/8 b - -|h6h5 f5d6 f7e7 d6b7
bT8sD|675|free|1r6/6p1/5b1p/P4R2/1B2k1PP/7K/8/8 w - -|f5f4 e4f4
eUIW5|675|mates|1k2r3/7R/8/8/1P6/P7/r7/5R1K w - -|f1f7 e8e1 f7f1 e1f1
ig5BH|675|fork|8/4k3/1K6/P1P4p/1n2b3/6R1/8/8 w - -|g3e3 b4d5 b6b5 d5e3
yCFRg|675|free|7r/1Nn1kp2/p1R1p1p1/3pP3/P4P2/6K1/1P5r/5R2 b - -|f7f5 c6c7
85Lqs|676|trade|5r2/8/2R1R3/6P1/p2k3P/P1b5/6K1/1q6 b - -|b1e4 e6e4
AaOP6|677|mate|2kr1b2/ppp2pp1/4pn2/4q1Nr/6B1/2NP4/PPP2PP1/R2Q1RK1 w - -|g5f7 e5h2
jywyz|677|mate|rR2k2r/3p1pqp/B1p1p1p1/p1B1Q2n/4P3/2P5/P1P2PPP/4K2R b Kkq -|a8b8 e5b8
QY1Qb|678|trade|r3qrk1/1ppn1ppp/p1b1p3/6P1/3PBPN1/2P4P/PP3P2/R2QK2R w KQ -|g4h6 g7h6
Wy8qR|678|skewer|8/pk6/2r5/8/2P1KP1R/8/7P/8 w - -|f4f5 c6c4 e4d5 c4h4
zI7mJ|678|fork|8/5k1p/5pp1/8/2r1NP2/4K1P1/8/8 b - -|f6f5 e4d6 f7f6 d6c4
BxkUA|679|mates|5qk1/r4pbp/2p5/2n1pQ2/1p2P3/1N5P/1P2RPPB/6K1 w - -|b3c5 a7a1 e2e1 a1e1
J7oUP|679|fork|3rr1k1/ppp3pp/4np2/8/P1NPP3/1P1Q2N1/6K1/8 w - -|d4d5 e6f4 g2f3 f4d3
QS6IT|679|mate|5rk1/1bp3p1/1p1p3p/p5qB/2P5/8/PPQ2PPP/4R1K1 w - -|c2e2 g5g2
TbxSP|679|mates|6k1/pr3r1p/3QP1pP/2p5/8/8/6P1/7K b - -|f7e7 d6d8 e7e8 d8e8
adYid|679|fork|8/pp5p/7k/5n1P/4p3/8/P7/4K2R w - -|e1e2 f5g3 e2e3 g3h1
fJSOu|679|trade|8/6p1/6k1/1p1nn2p/5R2/6PK/1r3N2/4R3 w - -|e1e5 d5f4
fmca4|679|mates|1Q4k1/3q1ppp/p7/1p6/8/8/P3rPPP/4R1K1 b - -|d7e8 b8e8 e2e8 e1e8
38UBM|680|fork|6k1/pN5p/5Ppr/5n2/8/1P6/P7/3K1R2 w - -|b7d8 f5e3 d1e1 e3f1
Laq9w|680|trade|8/p6p/1r2kp2/2b5/5p2/1P6/P3rQPP/3R1RK1 w - -|d1e1 c5f2
s57jj|680|fork|8/6pp/4k3/1p1n2P1/1P1P1r2/2PK4/8/4R3 b - -|e6f5 e1e5 f5g4 e5d5
7xAnQ|681|mates|2kr1r2/p1p3Bp/1p6/7b/8/8/PPP2bPP/RN3RK1 w - -|f1f2 d8d1 f2f1 d1f1
HEXKn|681|trade|2k2r1r/2p5/pp6/4RP1p/3P2nP/2P3R1/PP1N4/2K5 w - -|d2e4 g4e5
QOKWs|681|mate|r1bqkb1r/pp3np1/2p4p/3p3Q/3PR3/1B6/PP4PP/RNB3K1 b kq -|d5e4 h5f7
xgWpc|681|trade|r5k1/pp2N1pp/3p2q1/1P6/2P1n3/P4rBP/7K/R4R2 b - -|g8h8 e7g6
0Tbws|682|free|3r4/p2PQrk1/2R2ppp/8/5P2/1P6/P1P3qP/1K5R w - -|e7d8 g2h1
aPtao|682|fork|4r3/p5pp/k4p2/2p5/3pN3/1P1K1BP1/5P1P/8 b - -|a6b5 e4d6 b5b4 d6e8
gQJIl|682|fork|8/5p2/7k/1P1n2pP/8/7P/4B1K1/8 w - -|e2c4 d5e3 g2f3 e3c4
pYB9a|682|mates|5rBk/6bp/p2p4/1p2p2N/4P1Q1/P7/1PP2qPP/3R2K1 w - -|g1h1 f2f1 d1f1 f8f1
7dWwZ|683|fork|1k6/8/KP6/8/4Bp2/1n5P/8/8 w - -|h3h4 b3c5 a6b5 c5e4
WDCrW|683|queen|8/4kp2/2P1p1p1/pB1p4/3P2P1/Pn4K1/5P2/8 b - -|b3d4 c6c7 e7d6 c7c8q
HTb1i|684|free|r7/6k1/r5pp/3PN3/bp2P1P1/8/1K5P/R6R w - -|e5d7 a4d7
csDe2|684|free|3r2k1/1p3p2/1qppr1pp/p3p3/2PPP1n1/1P2NN2/P1B1Rn2/1R1Q1K2 w - -|e2f2 g4e3
DVdoZ|685|fork|8/ppp2k2/5p2/8/3P2p1/P1PN2n1/1P1B2Kp/8 w - -|g2h2 g3f1 h2g2 f1d2
R5b3O|685|mates|6k1/pp2pp1p/2br2p1/8/1pP5/PP1R4/R3Q1PP/1Nq4K w - -|e2d1 c1d1 d3d1 d6d1
UECpf|685|mates|7r/1p3Q2/p4ppk/8/4N2q/8/PPP5/1K2R3 w - -|e1e2 h4h1 e2e1 h1e1
Wem86|685|skewer|4k2r/Rp2npp1/4p3/3pP2p/7P/1Pr2N2/5PP1/5RK1 b k -|c3b3 a7a8 e8d7 a8h8
RAqMV|686|skewer|8/2r1k3/2P1p3/p6r/2N1N3/P4P2/5P2/3R1K2 w - -|d1b1 h5h1 f1g2 h1b1
qn0qM|686|skewer|R7/8/8/4pP2/2p4P/4kP2/5r2/3K4 b - -|f2f3 a8a3 e3f4 a3f3
sIOiq|686|trade|6k1/1P4p1/2N5/P7/8/2P1KP1p/8/1r6 w - -|b7b8q b1b8
xpA8d|686|free|r4rk1/pbqn1ppp/1b3P2/1pp1p1P1/4n3/3N3P/PPP1N1B1/R1BQ1R1K b - -|e4g3 e2g3
JVM7a|687|fork|8/8/2N2k2/7p/3pP2P/1r1P1K2/8/8 w - -|c6d4 b3d3 f3e2 d3d4
fiFbx|687|mates|5rk1/3p1ppp/p3p3/Pr2P3/3PP1Pq/5Q2/7P/R4RK1 b - -|f8b8 f3f7 g8h8 f7f8 b8f8 f1f8
hqGRo|687|fork|8/r3k1p1/5p1p/4n3/P1R1N1P1/8/5K1P/8 w - -|c4b4 e5d3 f2g2 d3b4
T4glZ|688|mates|3Q1rk1/1p2nppp/1np2q2/4p3/2B1P3/2P2P2/P1P2P1P/2KR3R b - -|b6c4 d8f8 g8f8 d1d8
oi2cX|688|mate|r4rkb/2qbppnp/3P2pB/2pP4/p3NP2/2P2Q2/P1B3PP/R4RK1 b - -|e7d6 e4f6
4aNqi|689|trade|r1b1k1r1/pp4pp/n1pp1p2/4p1qP/4P1P1/P1NPPQ1N/1PP5/1K1R3R b q -|c8g4 h3g5
EiHEr|689|trade|rn1q1rk1/ppp3p1/4p2p/2bpP3/5B2/2P3Q1/PPP3PP/R3KB1R b KQ -|d8g5 f4g5
8qgpt|690|trade|8/3r4/1p5k/p1b3pP/2Pp2K1/1P1R4/P4B2/8 w - -|f2e3 d4e3
UP9v8|690|free|r6k/ppq2p1p/3b1n2/3Pn1r1/5Q2/3P3P/PP1B1PB1/2R2RK1 b - -|c7e7 f4g5
emXYD|690|trade|r1b3k1/ppp3pp/3b4/3pR2q/3p1rp1/3B4/PPPQ1PPN/RN4K1 w - -|d2f4 d6e5
2hCPI|691|free|r3k1r1/1bq1ppQp/p1np1np1/1ppN4/4P3/3P1NPP/PPP2PB1/R3K2R b KQq -|g8g7 d5c7
YbVRZ|691|fork|r5k1/B3R1pp/2p1p3/8/5n2/1P6/P1P3PP/6K1 w - -|a7d4 f4e2 g1f1 e2d4
l785m|691|queen|8/6B1/r4P2/6K1/4k3/8/8/8 b - -|e4e5 f6f7 e5e6 f7f8q
DDP9t|692|fork|1r1qr2k/pp3p1p/2p2pnB/3pp3/4P3/1BPP3P/PP3PK1/R2Q1R2 w - -|d1f3 g6h4 g2g3 h4f3
R5IBi|692|fork|1r6/1P2kpp1/7p/2pBn3/4P3/5P2/5K1P/3R4 w - -|d1c1 e5d3 f2e3 d3c1
Xwakl|692|fork|2rr2k1/5pp1/2N1p2p/3P4/1p2P3/b1p1P2P/P1R3P1/5RK1 b - -|d8d6 c6e7 g8f8 e7c8
qKOpa|692|trade|7R/3P4/3r2p1/8/2P5/2K3k1/7p/8 w - -|d7d8q d6d8
tilCq|692|free|r6k/p1p1r2p/1bp2p2/3p2pq/1P1P4/B1P1QNPb/P4P1P/R3R1K1 w - -|e3e7 h5f3
SqlDS|693|mates|r1b2r2/pppp1Bk1/2n5/8/6p1/1QP5/P2Np1PP/4N2K w - -|f7h5 f8f1 d2f1 e2f1q
mcVwi|693|trade|3qr1k1/2r2ppp/p2p4/1p1BbP2/3RQ3/2N5/PPP2PPP/4R1K1 w - -|f2f4 e5d4
pbADB|693|fork|2k3r1/2p5/1p6/5N2/1P1bKP2/P6r/3B4/1R6 b - -|d4h8 f5e7 c8b7 e7g8
pxd7p|693|fork|2r3k1/p1r2pp1/2p1p3/2N1Pn1p/1P1P3P/P5P1/6K1/R1R5 w - -|c1c4 f5e3 g2f3 e3c4
0eVd2|694|fork|8/p4kp1/3p1p1p/1bpP1N2/8/6P1/PP3PKP/8 b - -|b5c4 f5d6 f7g6 d6c4
BTTJ5|694|fork|8/4N3/1b6/p7/Pp4k1/1P1K4/8/8 b - -|g4f4 e7d5 f4e5 d5b6
qT3yb|694|mates|1k1r4/1p3p2/B3p1p1/6R1/4bP1Q/8/PP1q4/1K4R1 w - -|b1a1 d2d1 g1d1 d8d1
2rlO8|695|fork|8/1N3k1p/5Pp1/pb1p4/1p6/8/PPPK3P/8 b - -|a5a4 b7d6 f7f6 d6b5
eTPqe|695|mates|7r/p1pk4/Qp3p1r/1P1p1R2/3P2p1/1PP3q1/5R1P/6K1 w - -|h2g3 h6h1 g1g2 h8h2
4tT8X|696|trade|1k1r4/1pb2b2/p3p2p/P5p1/1P1NB3/8/5PPP/3R2K1 w - -|d4c6 b7c6
6sWkm|696|trade|7r/ppr1n3/3p2k1/3P1qP1/7p/4Q3/PP6/3R1R1K b - -|h4h3 f1f5
MkZ26|696|free|8/4n1k1/4PP2/4b3/8/8/6K1/8 b - -|g7g6 f6e7
QkLZG|696|mate|r1bq1r1k/pp1p2pp/2np4/4pnNQ/2BPp3/2P5/PP3PPP/R1B2RK1 b - -|g7g6 h5h7
cVD31|696|mate|r3k2r/pp1b1ppp/2nbpn2/3P3q/8/1BN2P2/PP4PP/R1BQ1R1K w kq -|d5c6 h5h2
euxu2|696|trade|r3r1k1/pp3ppp/6q1/3Pn3/4N3/5R1P/PP2B1P1/R2Q1K2 w - -|e4g3 e5f3
ktZAA|696|fork|3r4/5pk1/6p1/p1p1P1N1/P7/1P5P/6PK/8 b - -|f7f6 g5e6 g7g8 e6d8
y8BQQ|696|fork|5bk1/1b5p/6p1/p1pPp3/1p2N3/1P4P1/PB5P/5K2 b - -|b7d5 e4f6 g8f7 f6d5
QpCyd|697|mate|4rkr1/ppp3pp/3p4/2bQN3/4P3/8/PP3qPP/R1B1R1K1 w - -|g1h1 f2e1
mL7SV|697|fork|5rk1/5p1p/p1Nr2p1/Pp6/8/1p3BP1/1R3PP1/6K1 b - -|f8c8 c6e7 g8g7 e7c8
pZCsC|697|fork|8/8/1p5p/5n2/P4k1P/5P2/6K1/3B4 w - -|h4h5 f5e3 g2h3 e3d1
8nyaw|698|fork|4r1k1/Bp3pp1/n1p3p1/4P3/5P2/PPn3P1/6BP/5RK1 w - -|a7d4 c3e2 g1f2 e2d4
L6QSC|698|mate|r1b1k2r/ppp3p1/3p1p2/2b1q2p/2BNP1nB/7P/PPP2PP1/R2Q1RK1 w kq -|d4b5 e5h2
fTTdo|698|fork|3r2k1/2p2p1p/3q2p1/1p2p3/1Pn1N3/2Q4P/2P2PP1/1R4K1 b - -|d6d5 e4f6 g8f8 f6d5
HxPsF|700|mate|2R3k1/pp3p2/6p1/8/7Q/7P/Pq1r1rP1/6K1 b - -|g8g7 h4h8
Krhm0|700|trade|r3q1k1/pp4pp/6b1/2bpn3/2p3BP/2P3Q1/P1P3P1/R1B1R2K b - -|e5g4 e1e8
eVCoz|700|queen|8/8/8/P1k2N2/K7/1p6/8/8 w - -|f5e3 b3b2 a4b3 b2b1q
dZfLe|701|mates|6k1/4r1rp/4p2R/3pP1p1/3P1P2/Q6R/1p4PK/4q3 b - -|b2b1q a3a8 b1b8 a8b8 e7e8 b8e8
WnTfp|702|free|2r3k1/5pp1/3Bb2p/pp2P3/8/1P3N2/P1n2PPP/2R3K1 w - -|f3d4 c2d4
SVc2W|703|queen|8/KP6/8/8/P7/2q5/7k/8 b - -|c3b3 b7b8q b3b8 a7b8
7w77W|704|pin|8/8/1QK5/2p5/P2r4/2kp4/8/8 w - -|b6c5 d4c4 c6d6 c4c5
4QpZV|707|mates|4rrk1/p3bRpp/4P3/2pp4/2qN1Q2/2P5/PP4PP/5R1K w - -|f4g4 c4f1 f7f1 f8f1
XpKxO|707|trade|r2q1rk1/2p1bpp1/p2pb2p/3QP3/2p1P3/P1N1PN1P/1PP3P1/1K1R1R2 w - -|e5d6 e6d5
6S9Rc|708|mates|2kr4/p1p5/2p4p/5p2/8/8/PQPq1PPP/4R2K w - -|e1b1 d2d1 b1d1 d8d1
Yyioi|710|trade|8/8/8/2k3K1/2b1p2P/4P2B/5p2/8 b - -|f2f1q h3f1
1xd3m|711|mate|r2q1rk1/pbp2pbp/1pn1pB2/7R/2pP4/2N1PN2/PPQ1BPP1/R3K3 b Q -|d8f6 c2h7
h2cQu|711|fork|7r/k4pp1/p7/1pN5/1P1p3p/5BnP/P1R3PK/8 w - -|c2d2 g3f1 h2g1 f1d2
pFoOO|711|free|r2n1r1k/pp4p1/2pB1n2/5bp1/2B1P3/6P1/PPP3P1/R3R1K1 b - -|f8e8 e4f5
tH6lS|711|pin|6k1/p7/1p3r2/3P2p1/2P4p/5P1P/P4KPB/8 b - -|g8g7 h2e5 g7g6 e5f6
PGtv1|712|reveal|rnbqr1k1/pp2bppp/2p2n2/8/3PN3/6P1/PPQ1NPBP/R1B1K2R b KQ -|c8f5 e4f6 e7f6 c2f5
ajKi0|713|skewer|3b4/8/2p1k1p1/1p2Pp2/1P1K1P2/7P/8/4B3 w - -|e1f2 d8b6 d4d3 b6f2
hzSCM|713|skewer|4k2r/1p3p2/p6p/4r3/2R2pp1/8/PP4PP/R5K1 b k -|e5e2 c4c8 e8e7 c8h8
iZJnf|713|queen|8/3rk2p/PR4p1/5b2/1P6/3p4/3K4/8 b - -|d7a7 b6b7 a7b7 a6b7 f5e4 b7b8q
uxeNQ|713|skewer|7R/8/3Pk3/5p1p/6p1/6P1/3r1PKP/8 b - -|e6d6 h8d8 d6e6 d8d2
2QY9X|714|skewer|8/8/p5p1/P1knp1P1/3p4/1K3P2/3B4/8 b - -|d5e7 d2b4 c5b5 b4e7
L6uBf|714|fork|3r4/6p1/1k3p1p/p4P1P/3NK3/3B2P1/8/8 b - -|b6c5 d4e6 c5b4 e6d8
ppNDi|714|pin|2B5/4k3/pp6/4p3/1P6/P7/2P1pr1P/1K2R3 w - -|h2h4 f2f1 b1c1 f1e1
7S1nb|715|skewer|8/p2R4/1p1p4/2pPp2k/4Pp2/5P2/r6P/5K2 b - -|a2h2 d7h7 h5g5 h7h2
KKk5s|715|mates|3r2k1/pp3ppp/8/1qrp1R2/4QP2/2P3PP/PP1R3K/8 b - -|d5e4 d2d8 b5e8 d8e8
NMxbh|715|fork|3r2k1/5ppp/pN2p3/4b3/3n4/3PB1P1/PP3P1P/2rR2K1 w - -|d1c1 d4e2 g1f1 e2c1
cnucv|715|trade|r7/pkqnR2p/2bp1QpP/1pp3B1/5P2/8/P6P/5RK1 w - -|f1d1 d7f6
QzgpC|718|skewer|Q6r/5kp1/5p2/5P2/2Pp2P1/3PpPp1/p5K1/8 w - -|a8a2 h8h2 g2g3 h2a2
uf96L|718|trade|8/1kp4p/3r2pb/1N3p2/4n3/2P1P1P1/PP4KP/R1Br1R2 b - -|d1f1 b5d6
8jybv|719|fork|1r6/4k3/3p3p/4n1p1/1P1QP3/3P3P/5PP1/6K1 w - -|g2g3 e5f3 g1f1 f3d4
hFRd7|719|trade|4r1k1/pp3p2/5Bpp/2p5/2B2P1P/4n3/PPP3P1/3R2K1 w - -|c4e2 e3d1
3nVmy|720|skewer|8/1p6/p7/7R/Pr2k3/5p2/5K2/8 b - -|b4a4 h5h4 e4d5 h4a4
DVkoA|721|mate|rnbqk1nr/pp1pp1b1/7p/2p2PpQ/2B1P3/8/PPPP2PP/RNB1K2R b KQ -|e8f8 h5f7
VX2fQ|721|fork|1rb1kb1r/3pqnpp/p7/1ppNP3/5P2/8/PP2Q1PP/R1B2RK1 b k -|e7e6 d5c7 e8d8 c7e6
meIPj|722|pin|3r2k1/6p1/p2b1pPP/3p1P2/1p2p3/4R3/1PP4R/2K5 w - -|h2h1 d6f4 c1d1 f4e3
xLoKu|723|skewer|4R3/8/3Pk3/2p5/8/2n3P1/3r3P/7K b - -|e6d6 e8d8 d6e5 d8d2
xkgQN|723|skewer|5R2/8/8/6P1/6k1/3K4/6r1/8 b - -|g4g5 f8g8 g5f4 g8g2
7MTCN|724|fork|3r2k1/5p2/2N2p1p/3P1b2/8/3PbP2/P1r3PP/R4R1K b - -|d8d5 c6e7 g8f8 e7d5
LrzYH|724|mate|r1b2rk1/pp2pp1p/3p2pB/2pPq3/2P1B1n1/8/P2N1PPP/R2Q1RK1 w - -|h6f8 e5h2
MZlNl|724|skewer|3k4/5R2/8/5K2/5b2/8/6r1/8 w - -|f5f4 g2f2 f4e3 f2f7
zCFIC|724|fork|1r2r3/R5pp/5k2/4p3/Pp2Pn2/5N2/1P3PPP/5RK1 w - -|f1c1 f4e2 g1f1 e2c1
0hB8w|725|queen|8/3K3p/2P3p1/8/6PP/8/k7/1r6 b - -|b1b8 c6c7 b8b4 c7c8q
kOcTR|725|fork|8/4kppp/4p3/8/1b1N4/4P2P/5PP1/6K1 b - -|h7h5 d4c6 e7d6 c6b4
kasyg|725|free|r1b3k1/1p1n2pp/2p1pr2/p2PNp2/2P5/8/P3BPPP/2R1R1K1 w - -|d5c6 d7e5
AZ778|726|mate|2rq1r1k/1p2R1pp/2p3b1/1p1p4/3Q4/1BP4P/PP3PP1/4R1K1 b - -|c8c7 d4g7
xv598|726|trade|8/1kp4p/1p1b1B2/5p1P/8/3K1P2/pr4P1/R7 b - -|d6a3 f6b2
gZ4Gw|727|mates|r1b4k/pp1n1Qnp/2p5/8/2Pq4/8/PP4PP/R4R1K b - -|b7b5 f7f8 d7f8 f1f8
5Xgtk|729|fork|8/8/6p1/4k2p/4pP1P/2r1N3/5PK1/8 b - -|e5f4 e3d5 f4g4 d5c3
7uifC|729|trade|r2N1rk1/pb5p/1p4p1/3p1p2/2B5/1Pn1P3/PK3PPP/3R3R w - -|d8b7 c3d1
NQ4R2|729|fork|r5k1/5pp1/p2B3p/8/4n1P1/1R5P/5PP1/5K2 w - -|d6a3 e4d2 f1e2 d2b3
brZVr|729|trade|3r2k1/ppB2p1p/6p1/8/3P4/bP2P2P/P1pr1PP1/2R2RK1 w - -|c7d8 a3c1
8HIAa|730|mate|r4rk1/1pp2pp1/1pb2n1p/4Q3/6q1/P1NB4/1PP2PPP/3R1RK1 w - -|e5f5 g4g2
JPJz5|730|fork|2r3k1/4pp1p/2Np2p1/1P6/np6/4P3/5PPP/1R4K1 b - -|a4c3 c6e7 g8g7 e7c8
maIaM|731|mates|7k/nppR2p1/1b6/pP2p1N1/2b3P1/2P5/3N1r2/1K6 b - -|c4b5 d7d8 b5e8 d8e8 f2f8 e8f8
FomT1|732|fork|r3r3/4kp2/2p4p/p1npB1p1/7P/1PP1PP2/P4KP1/3R1b1R w - -|d1f1 c5d3 f2e2 d3e5
FscQt|732|skewer|2R5/5pp1/3k3p/p2r4/6PP/P5P1/7K/8 b - -|d5d3 c8d8 d6e7 d8d3
LHHxW|732|free|8/p7/8/4n1kN/3K2p1/2P5/PP6/8 w - -|d4e5 g5h5
TnlKr|732|skewer|8/2R3P1/8/p7/1k6/2p5/Pr1pK3/8 b - -|b2b1 c7b7 b4a3 b7b1
YPsN5|732|skewer|2r5/3k4/3n3p/3K4/P1P2R2/2P5/7P/8 b - -|d6b7 f4f7 d7e8 f7b7
cZDPd|732|fork|rn2kb1r/2p1npp1/ppPp3p/3NpP2/4P3/7N/PPP3PP/R1B2RK1 b kq -|b8c6 d5c7 e8d7 c7a8
ZkQoB|733|fork|8/3k4/4p1p1/8/1K3BPP/8/5n2/8 w - -|g4g5 f2d3 b4b5 d3f4
qMDt1|733|skewer|2Q5/K7/6p1/8/6k1/8/8/7q b - -|g4h5 c8h8 h5g5 h8h1
yUgAG|733|skewer|2R5/4k3/2p5/8/1p6/1P6/3r4/1K6 b - -|e7d6 c8d8 d6e6 d8d2
1P58K|734|mate|r2q1r2/1pp2p1k/p1n4p/3ppN2/4P1Q1/2PP2b1/PP4PP/R4R1K b - -|g3f4 g4g7
IVvvf|734|trade|2k5/pp5p/8/3pb3/4rR2/1P4r1/1P1Q2PK/8 w - -|h2g3 e5f4
t6ujV|734|trade|r3qrk1/pb2bnp1/1p3nNp/8/1PB1p3/BQP4P/5PP1/R4RK1 b - -|g8h7 g6f8
tSewc|734|trade|r2b2k1/8/P1p1p2p/2P1P1p1/2pP4/7P/1R3BP1/6K1 w - -|b2b6 d8b6
5m7IW|735|fork|8/p7/4p1k1/1p1pPnpp/2pP4/P1P3K1/1P1N4/3B4 w - -|g3g2 f5e3 g2g1 e3d1
EHHd4|735|fork|6k1/1p3ppp/p1r5/3pn3/8/P1P4P/1PB2P1P/R5K1 w - -|a1e1 e5f3 g1f1 f3e1
LlF6Q|735|mates|1r3k1r/4Rp2/2Bp4/ppp3PN/3q3Q/7P/PP4P1/4R2K b - -|d4h4 e7e8 b8e8 e1e8
P9Uwb|736|pin|7k/5p2/4p2b/p2pP3/3P4/2P5/5qR1/6K1 w - -|g2f2 h6e3 g1f1 e3f2
iq0gR|737|fork|8/k5p1/4p2p/P4p2/1nP1p3/4K2P/5PP1/R7 w - -|e3d4 b4c2 d4e5 c2a1
ocJNm|738|fork|8/p7/1p6/1PpPk3/3pN1b1/P2P2P1/5K2/8 b - -|e5d5 e4f6 d5d6 f6g4
tzMrD|738|skewer|8/8/4pk2/PR4p1/1K6/2P5/8/r7 w - -|b5b8 a1b1 b4c5 b1b8
5vq8g|739|fork|1r4k1/1r2ppbp/3p2p1/RPpPn3/4P3/1P4P1/3B1PBP/1R4K1 w - -|g2f1 e5f3 g1g2 f3d2
GGt6K|739|mate|rnbq2kr/pp2p1bp/5np1/6N1/8/1Q6/PP1P1PPP/RNB1K2R b KQ -|g8f8 b3f7
5ZsPO|740|skewer|1R6/7p/1p2kP2/p7/8/1P6/P2p1r2/3K4 b - -|e6f6 b8f8 f6g5 f8f2
0sM96|741|skewer|8/8/4k3/P3p2q/1KR3p1/8/8/8 b - -|h5g6 c4c6 e6f7 c6g6 f7g6 a5a6
FydZb|741|mate|rnb2rk1/pppp2p1/7p/8/4Pq2/2N2N2/PPPK1bPP/R2Q1B1R w - -|d2e2 f4e3
TrtNG|741|fork|8/1p4pp/1b1k4/3P4/P1n2P2/8/6PP/1R4K1 w - -|g1f1 c4d2 f1e2 d2b1
EKCs3|742|mate|r2q1rk1/pp1n1pp1/1n1p4/6PQ/8/2P1P3/PP3P2/R3K1NR b KQ -|f8e8 h5h8
QNzwG|742|mates|3R1rk1/5ppp/1p2p1q1/p4n2/1P6/P5NP/3Q1PP1/6K1 b - -|f5g3 d8f8 g8f8 d2d8
RW2my|742|fork|1r1qkn1r/1Bp2pb1/pp2p2p/4n1p1/PPPP4/2N1B1P1/3Q1P1P/R4RK1 w k -|b7a6 e5f3 g1g2 f3d2
gn2rv|742|fork|8/4Q3/1n1p1p2/5k2/1P6/4P3/pK4P1/8 w - -|e7d6 b6c4 b2a2 c4d6
nQEdH|743|free|4Rr2/pp4pk/6n1/8/2p3P1/2P3K1/PP3P2/5R2 w - -|e8c8 f8c8
pJKa3|743|fork|8/1r3kpR/1p3p2/p4P2/P1pnP3/5PK1/8/1R6 w - -|b1c1 d4e2 g3g4 e2c1
gX2zj|744|fork|8/p2k4/2pp4/1p6/BP2PP2/P1Pn1K2/8/8 w - -|a4c2 d3e1 f3g4 e1c2
zfxj9|744|trade|6K1/7P/8/6P1/3b4/2pk4/8/8 w - -|h7h8q d4h8
0Rp7M|746|trade|r5k1/5p1p/pq1p2p1/3Pr1B1/1p2n3/3R2QP/PPP3PK/5R2 w - -|g5e3 e4g3
5jnUu|746|mates|r4bk1/1p1q1p1p/4P1pB/3p4/1PrN2p1/8/5Q1P/5RK1 b - -|f7e6 f2f8 a8f8 f1f8
yboyd|746|skewer|5R2/8/8/4k1p1/7p/7P/5PK1/5r2 b - -|f1e1 f8e8 e5f5 e8e1
EDdjN|747|fork|5rk1/5pp1/p4n1p/2RP1N2/P4P2/6P1/1P3K1P/8 w - -|d5d6 f6e4 f2e3 e4c5
TlSL4|747|mates|r5k1/1b1nqpp1/4p2p/2r5/P7/3Q1N1P/2B2PP1/R4RK1 b - -|b7f3 d3h7 g8f8 h7h8
rHkVv|747|trade|2r3k1/5pp1/p2p3p/2P1p3/1P1pP3/P2n1PqP/3Q1RP1/2R4K w - -|c1c2 d3f2
xQZkM|747|fork|rr4k1/2p2pp1/3bp3/3q2Pp/pp1PNP2/5Q1P/PPP5/1K1RR3 b - -|g7g6 e4f6 g8h8 f6d5
3m6B9|748|fork|2r3k1/pp2pp1p/3p3P/P2Nn1p1/2r1P1P1/5P1R/1PP5/R3K3 b Q -|c4c2 d5e7 g8f8 e7c8
7XMPq|748|reveal|3r2k1/1p3pp1/p6p/8/2Pq4/1P1pR3/P2Q1PPP/5K2 b - -|d4f4 e3e8 d8e8 d2f4
IOssc|748|free|2rq3k/pb1nnrp1/1p2Rp2/2pp4/3P3B/2PB1N2/PP1Q1PPP/4R1K1 w - -|d3g6 e7g6
WPKsW|748|pin|8/p1pk4/1p1b4/2p5/2Pr4/1P6/P2BK3/3R4 b - -|d6f4 d2f4 d4d1 e2d1
ffWHx|749|mates|1r4k1/p1q2ppp/8/2pp3N/3b2P1/5P1P/P3Q3/4R2K b - -|g7g6 e2e8 b8e8 e1e8
4JhUX|750|skewer|5rk1/1N2bppp/p2p4/4p1Pn/4P3/4BP2/rPPR3P/2K4R w - -|b2b3 a2a1 c1b2 a1h1
7Xw36|751|mate|2bR4/p3rkp1/1p3p2/1N3P1p/1P4P1/3P3P/3K4/8 b - -|c8a6 b5d6
Q3Bu2|751|fork|3k4/8/3P4/2K5/b1N5/1p6/8/8 b - -|d8d7 c4b6 d7d8 b6a4
k6iOJ|751|reveal|2k5/p6p/2p5/5p2/4p1b1/1PK1P3/2P2r1P/5B1R b - -|g4d1 f1a6 c8c7 h1d1
lvqFd|751|fork|8/4b3/8/pr6/2NPk1pP/1P2B3/2K2P2/8 b - -|e7h4 c4d6 e4d5 d6b5
sZ0sQ|751|mates|3r2k1/p4ppp/3r4/8/2Qp4/5R1P/PP4PK/3q4 b - -|d4d3 c4f7 g8h8 f7f8 d8f8 f3f8
ksIpH|753|skewer|8/8/5P2/8/5r2/4pk2/8/R5K1 b - -|f4f6 a1f1 f3e2 f1f6
ktE5O|753|free|2r3k1/2N2ppp/1p2qn2/p7/P3P3/5P2/1P3QPP/2R3K1 w - -|c7e6 c8c1
EXSVO|754|reveal|7k/2pq2b1/p1npr1Qp/1p4p1/8/2P2NBP/PP3PP1/3R2K1 w - -|g6f5 e6e1 d1e1 d7f5
Rnh23|755|mate|r3r1k1/pp1n1pPp/2pb4/q2p4/3PnP2/2N1P3/PPQ1BP2/2KR3R b - -|e4c3 c2h7
biIIv|755|mate|8/5N2/8/8/2P5/PP2k3/1r6/4KB2 w - -|b3b4 b2b1
58TzN|756|fork|6N1/3k4/p3p3/1p1pP1p1/4r3/2B5/PP4P1/6K1 b - -|d5d4 g8f6 d7c6 f6e4
FHqeK|756|mates|3qr1k1/1b3pp1/4p3/3pR2Q/3P4/2PB3P/5PPK/r7 b - -|d8e7 h5h7 g8f8 h7h8
PWb35|756|fork|8/8/3K1p2/4p1k1/1R3n2/5P1p/7P/8 w - -|d6e7 f4d5 e7d6 d5b4
hHo1b|756|free|4k1r1/p2p1Npp/3P1nn1/bN1b2B1/P7/1B6/1P3PPP/2R3K1 w - -|c1c8 e8f7
7ZXwq|757|mate|rn1Q1qkR/pb6/1p4p1/4p1N1/2P5/8/PP2BPP1/2K5 b - -|g8h8 d8f8
lXU6t|757|reveal|5rk1/4nr2/4p2p/pp1pP2K/2pP2P1/P1P2N2/1P3R2/5R2 b - -|g8h7 f3g5 h6g5 f2f7 f8f7 f1f7
xw4jJ|757|queen|8/3k2Kp/5P2/1r4P1/7P/8/8/8 b - -|b5b4 f6f7 b4h4 f7f8q
aq1tP|758|queen|8/1N6/3R4/4p3/6P1/1pp4P/2k3P1/5K2 w - -|f1e1 b3b2 b7c5 b2b1q
2Y6sO|760|fork|8/8/8/r4pk1/5N1p/1B3K2/P7/8 b - -|a5c5 f4e6 g5f6 e6c5
afxRL|760|pin|8/1p2kp2/p3p1pK/P3P2p/4n2P/1P4P1/8/4B3 b - -|e4c5 e1b4 e7d7 b4c5
ealzn|760|reveal|r1b1r1k1/1p2qpb1/p2p3p/3nn1p1/2P1P3/5N1P/PP3PPB/RB1QR1K1 w - -|e4d5 e5f3 g2f3 e7e1 d1e1 e8e1
mawEA|760|fork|r2q1rk1/p3ppbp/2pp2p1/4n1B1/4P2P/1BN4b/PPPQ1PP1/R4RK1 w - -|g2h3 e5f3 g1g2 f3d2
RQWyl|761|fork|8/8/4pK2/7k/3PN3/8/7p/8 b - -|h2h1q e4g3 h5h6 g3h1
iWbbO|761|mates|r1b2r1k/pp3Rpp/2n5/6B1/2Bq2n1/3P2P1/PP4PP/RN2Q2K b - -|f8f7 e1e8 f7f8 e8f8
qinMB|762|trade|8/1p6/p1b4P/8/6P1/8/2kp4/5RK1 b - -|d2d1q f1d1
583cZ|763|mates|3r2k1/2Q2ppp/6q1/p1p2b2/PpPp4/3P3P/1P3PP1/4R1K1 b - -|d8c8 c7c8 f5c8 e1e8
AUwKw|764|trade|1r4k1/4ppbp/3p1np1/3P1P2/P1Q5/8/P2BNqPP/2R4K w - -|c4c8 b8c8
dbZ8U|764|mate|r4k2/1b2q1p1/p1n2pP1/1p2p2p/P2p4/1Q5P/1PP3P1/R3R1K1 b - -|e7c5 b3f7
gKQhc|764|free|5rn1/7k/p1N3pp/3p1b2/7B/1P6/P3r1PP/R4RK1 b - -|f5e4 f1f8
sQBS9|764|free|8/6pk/4pp1p/3p4/3P1Q2/2q3P1/1R3PK1/8 w - -|f4e3 c3b2
z4GZN|764|mate|3q2k1/2p3pp/ppp5/4Pp2/1P2bP2/P1KP4/1B2Q2r/6R1 w - -|e2h2 d8d3
NPrPU|765|free|8/6k1/8/p7/1p6/1P2Rqp1/P2K4/8 b - -|g7g6 e3f3
VrSvJ|765|mate|r4rk1/p2p1ppp/1p1p4/5Q2/3P4/6q1/PPPB2B1/2K4R b - -|g3g2 f5h7
qpCRu|765|fork|2r3k1/p7/4p2p/2p1n3/P2p4/6P1/2R2P1P/3R2K1 w - -|d1d4 e5f3 g1f1 f3d4
qvOn7|765|reveal|r5k1/ppq2pp1/3b1n1p/2p4b/3pN3/P2P3P/BPPN1PP1/R3Q1K1 b - -|a8e8 e4f6 g7f6 e1e8
htidX|766|mates|8/p1k2B2/2p1P2q/4b3/8/1Q5P/PP4P1/2R4K w - -|b3a4 h6c1 a4d1 c1d1
6ETce|767|free|3r3r/pk3ppp/2p2n2/2b1p3/8/4PP2/PPKBN1PP/2R4R w - -|c2b1 d8d2
eMqpH|767|mate|5k2/5B2/5qp1/5P1p/5P2/5R1K/2r2bQP/8 w - -|f7g6 f6h4
At6VF|768|fork|r4rk1/4npp1/3p1n1p/4p2P/p1pPP3/1pP2QP1/1P2NP1K/1B3R2 w - -|f3e3 f6g4 h2h3 g4e3
2LcFa|769|reveal|4r1k1/pppqrppp/3p4/3Pn3/2P5/1P4QP/P2N1PP1/R3R1K1 w - -|d2f3 e5f3 g3f3 e7e1 a1e1 e8e1
lnuSO|769|trade|3r4/2k2P2/4N3/2K5/5P2/8/7p/8 b - -|c7c8 e6d8
Mddf6|770|mate|3rnk1Q/pp2brp1/2p3n1/q3p1P1/2B1P3/2P1BN2/PP6/R3K2R b KQ -|g6h8 h1h8
cl0EE|770|mate|rn2q1k1/ppp2pp1/7p/3n4/2B5/2PP1bB1/P1PK2PP/R2Q4 w - -|g2f3 e8e3
0IHRR|771|mate|5r1k/p2R3p/6p1/6rq/1Q3p2/2P3B1/P1P2P2/5RK1 b - -|f4g3 b4f8
GPdlI|771|trade|4Rrk1/1pp2pp1/p1qb2bp/8/PP1B4/1QP5/3n1PBN/3R2K1 b - -|f8e8 g2c6
GWD2I|771|mates|8/3R1p1p/p3p2Q/2q1krp1/8/1BP5/PP3PPP/3R2K1 w - -|h6h7 c5f2 g1h1 f2f1 d1f1 f5f1
fUXSi|771|mates|r3bk2/6Rp/nr6/3pBp1B/2pP4/2P5/3PQ1PP/7K w - -|h5e8 b6b1 e2d1 b1d1
gBv79|772|mates|6k1/3r1p1q/4p1pB/1p6/5Q2/P1P4P/1P4PK/8 b - -|d7d5 f4b8 d5d8 b8d8
q6alk|772|fork|7r/ppp3kp/3p2p1/5RN1/3q4/8/PPP1B2P/R1K5 b - -|g6f5 g5e6 g7f6 e6d4
4fID6|773|free|2k5/p1p3p1/4P3/1p3r1p/1P2R3/P2pK1P1/2qR3P/8 b - -|f5f3 e3f3
HBzTf|773|trade|2r2rk1/1p2nppp/p3p3/3pP2N/3P2P1/2P4R/PP5P/5RK1 w - -|f1f6 g7f6
JsAH7|773|free|8/8/1R6/P5kp/1r4p1/8/5PKP/8 w - -|a5a6 b4b6
VfjWv|773|mates|7k/4q1pp/8/1p3P2/3pP2P/1Pp5/rrP4Q/3B2RK b - -|d4d3 h2b8 e7d8 b8d8
FHb0i|774|mates|3R4/6p1/5p1k/5P2/6P1/3p2K1/8/3r4 b - -|d3d2 d8h8 h6g5 h8h5
Ia7se|774|fork|r6r/p3kp1p/3n2p1/2P5/4P1P1/P3Q2P/1b6/2KR1R2 w - -|c1b2 d6c4 b2c3 c4e3 f1f7 e7f7
sAjfW|774|fork|2k5/pp1q4/2n1b1p1/2p5/3pN2r/PP2N3/R1P3B1/3R2K1 b - -|d7f7 e4d6 c8c7 d6f7
0GYwD|775|mates|2rk4/8/3p2q1/3Q4/pp1P4/5N2/PPP2P2/1K2R3 w - -|f3e5 g6c2 b1a1 c2c1 e1c1 c8c1
54Yp2|775|free|r4rk1/pp3ppp/4pn2/2b2q2/Q7/2N1B2P/PP3PP1/R4RK1 b - -|f6d7 a4d7
KSMgC|775|fork|8/6pk/1r2p2p/p3Np2/3P4/P1n5/5PPP/2R3K1 w - -|g2g3 c3e2 g1g2 e2c1
ZUUbk|775|pin|8/8/8/pRp4k/8/3nK3/8/8 b - -|d3e5 b5c5 h5g6 c5e5
g72Tg|775|mates|r3kbnr/pbppqn2/1p2p1Q1/4P1B1/3P4/2N5/PPP3PP/R3NRK1 b kq -|e7g5 g6f7 e8d8 f7f8
Qtnqu|776|mates|2k2b2/p6R/2p1Q3/4p3/1q2P3/8/PP1r4/1K6 b - -|c8b8 e6e8 d2d8 e8d8
Qv2n0|776|fork|8/p3k1pp/8/1PPn1p2/3ppP2/6PP/P5K1/4R3 w - -|e1d1 d5e3 g2f2 e3d1
oNiP1|776|reveal|r1b1rk2/pp3p1p/5p2/2p1n3/8/1B6/PPP2PPP/RN2R1K1 w - -|b3d5 e5f3 g2f3 e8e1
tzgjX|776|queen|8/8/2K1kP2/4P3/1B6/4P2p/8/8 w - -|b4d6 h3h2 c6c5 h2h1q
TYVcW|777|mates|6k1/1b4pp/p7/1p6/3Pq3/8/P1rQ1RPP/7K w - -|d2c2 e4e1 f2f1 e1f1
vGqsz|777|mates|3r3k/2p3p1/2Bp3p/p3p3/P1P1Pp1q/5P1P/3RQbr1/1R5K w - -|h1g2 h4g3 g2f1 g3g1
ynvRn|777|mates|6k1/p4ppp/2p2b2/5Q2/4pB2/1P5P/P5PK/1q6 b - -|b1a2 f5c8 f6d8 c8d8
0CCNM|778|fork|r1b1k1nr/pp1p4/3N1pp1/8/3n4/8/PPP1BPPP/R3K2R b KQkq -|e8d8 d6f7 d8e7 f7h8
FXeGi|778|mate|r1b3k1/pp3pp1/4q2p/2Qp4/8/1P5r/PB2nRPK/4RN2 w - -|g2h3 e6h3
bj1dY|778|trade|8/5b2/p1P1r1k1/1p2Pp2/3Q1Pp1/P1B3p1/6K1/8 w - -|d4d6 e6d6
WvoOr|779|queen|8/p7/PR5P/2p5/2P5/3P4/1K1k3r/8 b - -|a7b6 a6a7 h2h6 a7a8q
h6uy7|779|mates|rn2kbQ1/ppp4p/3p2p1/8/8/5q2/PPPP3P/RNBK1B1R w q -|f1e2 f3h1 e2f1 h1f1
801Y3|780|free|4rr1k/pp4pp/8/3Q4/2P5/4p2q/P1P1K3/R3R3 b - -|h3g2 d5g2
cBsne|780|reveal|3r1rk1/ppp2p2/5nbp/1q2p1p1/2B3P1/P1QP3P/5P1B/3R1RK1 b - -|b5c5 c4f7 f8f7 c3c5
7Sm1M|781|fork|8/p4p2/4p3/4Pk2/1K4p1/2p3P1/P1R5/3n4 w - -|b4c4 d1e3 c4c3 e3c2
7dB7u|781|skewer|5rk1/3nQpp1/p3p2p/1p1p4/3P4/1P1BPP2/P5Pq/2R2K2 w - -|e7d7 h2h1 f1f2 h1c1
ydJfT|781|mate|2kr3r/pppbpp1p/2n3pn/1B2P3/8/8/PPPN1PPP/R1BKR3 w - -|d2e4 d7g4
KFbID|782|trade|6r1/p3p1N1/3k2p1/1pp1n3/5P2/2Pr4/PP4PP/3R1RK1 b - -|g8g7 f4e5
LIc21|782|reveal|1k2r3/pp2r1pp/2p2p2/3b4/3P4/P1PBB3/1P2R1Pb/3KR3 b - -|h2g3 e3f4 g3f4 e2e7 e8e7 e1e7
UxGcv|782|skewer|4n3/p4ppp/1pPk4/3pP3/P2K4/8/4B1PP/8 b - -|d6c6 e2b5 c6c7 b5e8
Yr9CH|782|mates|r4r1k/pp1b1qp1/2n1p2p/3pP1BQ/8/P1PB2R1/5PPP/R5K1 w - -|d3g6 f7f2 g1h1 f2f1 a1f1 f8f1
DNouL|783|reveal|3r2k1/1p4p1/3pp1q1/pPp1p1b1/2P1P1Qp/P2PN3/6N1/2B2RK1 w - -|g2h4 g5e3 c1e3 g6g4
JGJ0f|783|fork|2k1r3/1p4R1/2p1nB2/p3P3/3P4/1P1K4/8/8 w - -|g7g2 e6f4 d3e4 f4g2
WWinf|783|mate|2r5/1p2r2k/p2p1pRp/3QbP1P/2P5/8/4RKP1/2q5 b - -|c8c4 d5g8
oKbls|783|fork|3r1rk1/p5b1/3qp2p/1p3p1P/2pPQP2/P1P3R1/1PB5/2KR4 w - -|e4b7 d6f4 c1b1 f4g3
IG70Q|784|reveal|r1bq1rk1/pppnp1bp/3p2p1/3Pnp2/2PB4/1QN2NP1/PP2PPBP/R4RK1 w - -|a1c1 e5f3 e2f3 g7d4
LFoDv|784|trade|r1b1kb1r/pp3pp1/3p1q1p/2p1p3/2P1N3/5N1Q/PPP2PPP/R1B2RK1 b kq -|c8h3 e4f6
e7Is5|784|reveal|r2q1rk1/1p2b1pp/p2p1n2/2p1p3/2P1P3/2NPBR2/PP4PP/R2Q2K1 b - -|f6g4 f3f8 d8f8 d1g4
j6Bhi|784|fork|4r1k1/1pn4p/p2p2p1/P1p5/2Nb1P2/8/3B2PP/5R1K b - -|g8f7 c4d6 f7e6 d6e8
v9P7Z|784|reveal|5k1r/2p2ppp/p2b4/1p2r3/8/1P3P2/1PP2P1P/R1B1R1K1 w - -|c1f4 e5e1 a1e1 d6f4
YIbKZ|785|skewer|1q6/4nk1Q/3p2p1/2pPp3/2p1Pn2/2B2P2/rP1K4/1R6 b - -|f7e8 h7h8 e8d7 h8b8
fro9U|785|mates|6k1/6pp/2N5/1pn5/4p3/4r2P/6P1/5RK1 b - -|c5d3 c6e7 g8h8 f1f8
hlw9E|785|queen|8/pB3P2/P7/k1b5/4K3/1p6/8/8 w - -|e4d5 b3b2 d5c5 b2b1q
4NyTp|786|reveal|r4rk1/2p3p1/pb4pp/1p1qPb2/8/5RN1/1P2QPPP/2B2RK1 b - -|f5g4 f3f8 a8f8 e2g4
XppRm|786|mate|r4rk1/5ppp/pqn1p3/1p1pP1N1/1P1P4/P2Q2P1/5PP1/R4RK1 b - -|b6d4 d3h7
j9Smv|786|fork|6r1/4k3/p3p3/1p2Np2/3p1P2/PPn2K2/8/2R5 b - -|g8h8 e5g6 e7f7 g6h8
7cX0m|787|free|8/8/7k/RK3r1P/P7/8/8/8 w - -|b5c6 f5a5
WISSk|787|trade|4r1k1/p1p2ppp/2pq1r2/8/8/1PQ3P1/P4bKP/3R1R2 b - -|d6d8 d1d8
ZklVl|787|fork|8/p4p2/4k2p/1p2P1p1/1Pn1K1P1/P1R4P/8/8 w - -|c3f3 c4d2 e4d4 d2f3
G5Vih|788|fork|5r1k/1p3p1p/p1p2bpP/3P2n1/3P2P1/2K5/PPP1Bp2/R4R2 w - -|f1f2 g5e4 c3b3 e4f2
UPwRe|788|trade|3q1rk1/pB3pp1/4p1b1/1QP4p/8/3n1P2/PR2NKPP/7R w - -|f2f1 d3b2
goP1m|788|trade|r4rk1/p1p2ppp/b1p5/3n4/N2qp3/P3R2P/1PPP2PN/R1BQ2K1 w - -|c2c3 d5e3
mo1Qm|788|pin|8/6k1/5p1p/N3p1p1/4P3/2r2PB1/3p2PP/1R4K1 w - -|b1d1 c3c1 g1f2 c1d1
H7qBy|789|trade|3r2k1/p4pp1/1p5p/8/2q5/P3QP2/1P1p1KPP/3R4 b - -|c4c1 d1c1
WHrh8|789|fork|r7/r7/2kp2pp/P1pn1p2/R4P1P/4P3/3NKP2/R7 w - -|d2c4 d5c3 e2d3 c3a4
zwrmU|789|mates|4Q3/6p1/pkr2p1p/1pq5/8/6PP/2p2P2/2R3K1 b - -|b5b4 e8b8 b6a5 c1a1
AFil7|790|fork|8/1r4kp/2N3p1/3p4/1P1P4/4P2P/6PK/8 b - -|g7f7 c6d8 f7e7 d8b7
RSiUZ|791|free|r1b1r1k1/1pp2ppp/pnp5/2b1P3/2PN1P2/1P2B3/P5PP/RN3RK1 b - -|c8f5 d4f5
TvX3h|791|mate|r1b1k2r/1p3ppp/pq2p3/3pP3/P1p2PPb/1n1P4/1PP1N1BP/R1BQ1K1R w kq -|c2b3 b6f2
EXZsn|792|reveal|r5k1/pbq2pbp/2pr1np1/4p3/Q4B2/2N3P1/PP2PPBP/R2R2K1 w - -|f4e5 d6d1 a1d1 c7e5
FZiFp|792|mate|rnbk1r2/pp3B1p/2pp3b/Q2N2q1/3PP3/6P1/PPP4P/R4RK1 b - -|d8d7 a5c7
gHXBj|792|mates|4r1k1/4N1pp/7q/1r1p4/8/7P/1B3RP1/2R4K b - -|e8e7 c1c8 e7e8 c8e8
hcQ1G|792|reveal|5rk1/5p2/2q2b1p/p2Rp1pP/2p1Q1P1/P7/B1P2P2/2K5 b - -|f8d8 d5d8 f6d8 e4c6
oC83f|792|fork|3r1rk1/p1p2pp1/1p5p/3pP3/P2PnPP1/2P1RK2/7P/1RB5 w - -|c1a3 e4d2 f3e2 d2b1
5ZtR8|793|fork|1r4k1/6p1/7p/3bpN2/6P1/1p1PK3/1R5P/8 b - -|b8a8 f5e7 g8f7 e7d5
6cbQu|793|fork|r1q2rk1/p1pn1ppp/1pNbpn2/1Q1p1b2/3P1B2/2P3P1/PP2PP1P/R3KBNR b KQ -|d6f4 c6e7 g8h8 e7c8
QEhh5|793|fork|r1b3k1/pp3rP1/4p2p/7P/4BPn1/2B2R2/PP5P/R6K w - -|f3g3 g4f2 h1g2 f2e4
R4iR0|793|mates|5r1k/6p1/1Q1p1q1p/3Bp3/8/3P2Pb/4P2P/4R1K1 w - -|b6e3 f6f1 e1f1 f8f1
fnTFA|793|reveal|3r3k/p4p1p/1p4p1/2pq4/5P2/1P2Q3/P2B2PP/2R3K1 w - -|e3e5 d5e5 f4e5 d8d2
iv7KB|793|mate|1k1r3r/pp3p2/3bp3/6p1/2QP2p1/2N1B3/PPq2PP1/R3RK2 w - -|e1c1 h8h1
Ndbuv|794|free|1k1r4/1pp4p/3n2p1/NQ6/P2P4/KPP3q1/8/4R3 w - -|b5b4 g3e1
X8GXr|794|pin|6k1/2p2pp1/1p5p/p3P3/Pb1N4/7P/1P3PP1/6K1 w - -|f2f4 b4c5 g1f1 c5d4
800wT|795|fork|5n2/2b2kp1/r6p/r1p1P2P/1pKp1PP1/1P6/2P1R3/2B1R3 b - -|f8d7 e5e6 f7e7 e6d7
YaHBS|795|mates|2qr2k1/p4ppp/1p2p3/2nbP3/1BBR1P1P/1P4P1/P6K/3Q4 b - -|d5c4 d4d8 c8d8 d1d8
iX3fC|795|mate|r4rk1/ppp2pbp/6p1/4p3/4P3/2NB1N1n/PPP3PP/R1B1R1qK w - -|e1g1 h3f2
AxMy2|796|mates|r4rk1/1ppq1pp1/p2p3p/4p3/2P1Pn2/1PP1RNNb/P4PPK/R2Q4 w - -|g2h3 d7h3 h2g1 h3g2
Cppr1|796|trade|r2qk2r/3b1ppp/p1Npp3/6b1/1p2P1P1/8/PPPQN2P/1K1R1B1R b kq -|g5d2 c6d8
QEPdi|796|mates|2rk4/2p2p1p/2Q1p3/3p4/8/2PbB3/1P1K1P2/7q b - -|d3e4 e3g5 f7f6 g5f6
14SLa|797|mates|r7/5Q2/1kbp4/1p2pP2/2p1P3/1P1PbN2/1P6/1K1R3R w - -|d3c4 c6e4 d1d3 e4d3
79vt5|797|mates|r3r1k1/2pnqppp/p4n2/1pbN4/5B1Q/3B1P2/PPP2P1P/3R1RK1 b - -|f6d5 h4h7 g8f8 h7h8
9NrPJ|797|reveal|8/1p3p2/6p1/1k1p1p1p/1P1P3P/2P1RK2/r5P1/8 b - -|a2a3 c3c4 b5c4 e3a3
L6iAQ|797|trade|r2q2k1/pp3rpp/2pbpB2/3p4/8/1B2P1Q1/P1P2PPP/1R3RK1 b - -|d6g3 f6d8
PyRVV|797|free|r3k2r/ppp1qppp/2n5/3BPb2/1b1P2PP/5N2/PP3n2/RNBQ1K1R w kq -|g4f5 f2d1
UILOt|797|skewer|8/6p1/6R1/2k2P2/6Kp/8/8/7r w - -|g6g7 h1g1 g4h4 g1g7
Zx4Ut|797|mates|1r4k1/p2Q1ppp/4P3/5b2/5q2/8/P3BPPP/3R2K1 b - -|f5e6 d7d8 b8d8 d1d8
rWKvM|797|pin|5k2/8/p6p/6p1/P3p1b1/8/1P5P/1K2R3 w - -|e1e4 g4f5 b1a2 f5e4
8LXfC|798|queen|8/3k4/1P5R/7p/3K4/4Pb1p/8/8 w - -|h6f6 h3h2 f6f3 h2h1q
SAdmD|798|mates|1R2r2k/2r1P1pp/5p2/p7/8/P1Pn4/B5PP/4R1K1 b - -|c7e7 b8e8 e7e8 e1e8
dD5n8|798|fork|r2q1r2/pp1n2k1/2p1p1p1/3pPp2/3P1NpP/6Q1/PPP3P1/R4R1K b - -|f8h8 f4e6 g7g8 e6d8
lQ7FW|798|trade|4R3/p5pk/2Qb3p/8/6r1/P1P4q/1P3PP1/5RK1 w - -|c6e4 g4e4
DI5PG|799|mate|r4bk1/p1p3r1/1pPp3p/PP1PpP1q/5pn1/2B5/2Q1RPP1/3R1BK1 w - -|f2f3 h5h2
VOCfW|799|fork|1r5k/R6p/p5p1/1p1B4/1P3P2/6P1/2n3KP/8 w - -|a7a6 c2e3 g2f2 e3d5
Xcuyt|799|fork|2r3k1/6pp/5p2/n2Np3/8/2p5/6PP/2R3K1 b - -|c3c2 d5e7 g8f8 e7c8
sohU8|799|fork|r6r/p4ppp/3k4/3p2bN/3P4/4P3/P5PP/2R2RK1 w - -|h5g7 g5e3 g1h1 e3c1
B1rnZ|803|fork|4r3/8/4P3/3NK3/8/6k1/8/8 b - -|g3g4 d5f6 g4g3 f6e8
wu1h6|803|mate|2kr1b1r/pp3p1p/5N2/4p3/2b5/5N2/PP3PPP/R3K2R w KQ -|f3e5 f8b4
XccjO|804|queen|6b1/5B2/4p1P1/p3P3/3P4/P1K1kp2/8/8 w - -|f7g8 f3f2 g6g7 f2f1q
ZYoPM|804|skewer|8/7p/4pkp1/8/8/1p2P3/1N4rP/1R2K3 w - -|b2c4 g2g1 e1d2 g1b1
EnfVf|806|pin|r1bqk3/ppp2pp1/2nr1n2/4p2p/7P/1PP3P1/P3NRB1/RNB2QK1 w q -|c3c4 d6d1 b1c3 d1f1
0sgYj|807|mates|2r3k1/5ppp/Qp6/4p3/4b3/2P1q2P/PP2N1PK/3R4 b - -|c8a8 a6a8 e4a8 d1d8
VRzaD|807|fork|rbbqk2r/1p3ppp/1n2p3/pP1pP3/P4n2/B1PB1N2/3NQPPP/R3K2R w KQkq -|e2e3 f4g2 e1d1 g2e3
SR9Xy|808|mate|r1b2Rk1/ppp2r1p/5qpQ/3p3R/5B2/2PB2P1/P1P3KP/8 b - -|f7f8 h6h7
Zn2Tw|809|pin|8/5k2/5N2/6P1/2P4K/7P/2r5/8 w - -|f6e4 c2c4 h4g3 c4e4
eIVkF|809|mate|2kr3r/2p2p2/1pp1bq1p/3pN3/QP1P2p1/P2BP3/5PPP/4K2R b K -|d8d6 a4a8
k88NT|809|reveal|1r1r2k1/5ppp/4p3/7q/4BnP1/BP3PK1/7P/1R2Q3 b - -|h5e5 e4h7 g8h7 e1e5
HEEkR|810|mate|r1b1k2r/pp3ppp/3bP3/7q/8/2N2n2/PP3PPP/R1BQ1RK1 w kq -|d1f3 h5h2
Xcjpj|810|fork|4k3/1R6/6p1/p2KP2b/r7/7R/8/8 w - -|d5e6 h5g4 e6f6 g4h3
tvB1N|810|skewer|8/4k3/6K1/r7/5R2/8/8/8 b - -|a5a7 f4f7 e7d6 f7a7
44kxL|811|pin|r3k2r/ppp1qppp/2b5/2b5/2n5/2N1BP2/PPPQ2PP/2KR1B1R w kq -|f1c4 c5e3 c1b1 e3d2
6N3c7|811|lure|8/7p/6p1/4p3/b2kB3/P4KP1/7P/8 w - -|h2h4 a4d1 f3f2 d4e4
HsicP|811|fork|8/p2prk1p/1p3p2/1N3n2/2P2P1K/1P6/P6P/3R4 w - -|h4g4 f5e3 g4f3 e3d1
CovnW|812|pin|8/2p2R1p/3kp3/3p4/r2P3p/8/4N2K/8 w - -|f7h7 a4a2 h2g2 a2e2
5aIBP|813|skewer|8/p7/1p6/2b1k3/P1B2R2/1P4K1/3r4/8 w - -|g3f3 d2f2 f3g3 f2f4
FZFj9|813|skewer|7k/p7/2P2p2/3p4/1P6/P1R2p2/5K1r/8 w - -|f2f3 h2h3 f3g4 h3c3
cIY0v|813|fork|8/6pp/p1p2r2/3k4/1P2p3/2P1N1P1/P3KP1P/8 b - -|d5e5 e3g4 e5e6 g4f6
ejl8l|814|mates|2krr3/p7/bp2NPp1/5n2/3P4/2P5/PP3RPP/R1B3K1 w - -|e6d8 e8e1 f2f1 e1f1
1dwHq|815|fork|8/5r2/2k5/1R1p2P1/4nP2/P3P3/4K3/8 w - -|b5b1 e4c3 e2d3 c3b1
N5o8Q|815|skewer|8/p3R1pk/3P4/8/Pp3P1p/1Pp4b/2P2Kr1/3R4 w - -|f2e1 g2g1 e1f2 g1d1
ljJ41|818|fork|1r3r1k/2qb2p1/1p1p3p/3Bp3/2PnN2b/3P4/1R3PPP/R3QNK1 w - -|g2g3 d4f3 g1g2 f3e1
B26ZI|820|reveal|3r4/pp3k1p/4b1p1/5p2/P7/1P1B4/5KPP/3R4 b - -|e6b3 d3c4 b3c4 d1d8
oSFi0|821|queen|8/3R2b1/8/8/8/1n1pk2P/6K1/8 w - -|d7g7 d3d2 g7g3 e3e2 g3b3 d2d1q
rfGff|821|mate|rnb3kr/ppp3pp/8/2b1N3/3P3q/1QP3n1/PP5P/RNB1K2R b KQ -|g8f8 b3f7
5oUhl|822|mates|6k1/2r2r1p/p2p1pQR/2pPq1p1/1pP1P3/1P5R/P5PP/6K1 b - -|h7g6 h6h8 g8g7 h3h7
r8c3q|822|mates|r7/2R3p1/4R1p1/4P2r/1k6/2N2N2/1Pn2PPP/6K1 w - -|e6g6 a8a1 c3b1 a1b1 f3e1 b1e1
6r4vG|823|mate|6R1/p3qp2/1pk1r1p1/8/2Q5/4P2P/5PP1/6K1 b - -|c6b7 c4c8
D7EDw|823|mates|3Q4/ppp3pp/6kr/3B4/8/6P1/P1P2q1P/RN5K w - -|d5g2 f2e1 g2f1 e1f1
xRjcF|823|fork|3r4/5k2/p5p1/p3RnPp/4p2P/NP2P3/2P1K3/8 w - -|e5e4 f5g3 e2f3 g3e4
ZcHLF|824|mates|k4r2/pp3pp1/8/R3Q1Np/3r2n1/3q3P/PP3PP1/2R3K1 w - -|e5c5 d3d1 c1d1 d4d1
aQxxE|824|fork|8/4p1b1/rQp1k2p/P3Pp2/1n3Pp1/1PN3P1/5K1P/8 w - -|b6c5 b4d3 f2e2 d3c5
yiN9H|824|pin|3r2k1/ppRP2pb/7p/8/8/1P3PP1/PB4KP/3n4 b - -|d1b2 c7c8 g8f8 c8d8
3VuPu|825|mates|2k1r3/p1p2ppp/1pp5/2N5/3P4/8/PPb2PPP/R1B2K2 w - -|c5b3 c2d3 f1g1 e8e1
NjoW7|825|mate|2kr1b1r/ppp2p2/8/3N2pp/3nP3/2Nq4/PP1B3Q/R2K3R b - -|d4f3 h2c7
OKE2p|825|fork|3b4/p4p2/8/1p1b1k2/3P4/2P3P1/1P3K2/4R3 b - -|d8b6 e1e5 f5f6 e5d5
tECgh|825|reveal|5r1k/pp1q1pp1/3b3p/2pr4/3p4/P2P1Q1P/1PP2PP1/R1B2RK1 w - -|f3d5 d6h2 g1h2 d7d5
eVGQl|826|fork|r1b1k2r/p1pp1ppp/2p5/q7/1b2p3/4P3/PPQP1PPP/R1B1KB1R b KQkq -|d7d5 c2c6 e8e7 c6a8
AkEKK|827|mate|r3r3/1p3R2/pB6/1b1Pb3/4N1pk/P7/1P5P/3R2K1 b - -|e5b2 f7h7
gj1By|827|queen|6k1/5p1p/3P2p1/8/5rB1/2K2P2/P4P1P/8 b - -|f7f5 d6d7 f5g4 d7d8q
x8dNU|827|skewer|8/8/2P4k/R6P/3K2r1/p7/8/8 w - -|d4d5 g4g5 d5c4 g5a5
R0WUX|828|lure|rk2qb2/2p3r1/p4Q1p/1p6/4p3/2P1P1P1/PP3P1P/3R1RK1 b - -|g7d7 d1d7 e8d7 f6f8
saEzV|828|mates|1r4k1/1q3ppp/8/p7/2R4P/P1Q1PP2/1rPK4/7R b - -|b7f3 c4c8 b8c8 c3c8
aIqiO|829|mates|2r5/p7/3pk2p/1p2p1p1/8/PP1R2P1/1KrNRP1P/8 w - -|b2b1 c2c1 b1b2 c8c2
4LD6n|830|reveal|k7/1pq5/p1b5/8/3B1pP1/bP3N1P/P4PK1/2RR4 w - -|c1c2 c6f3 g2f3 c7c2
lNmtX|830|mates|4r3/5kpp/p1b2p2/2B5/2p3Pn/2N5/PP3P1P/3R1K2 w - -|d1d6 c6g2 f1g1 e8e1
tC0Ae|830|fork|8/1p6/5R1n/3p4/2k5/8/4K3/8 b - -|h6g4 f6f4 c4b3 f4g4
43eTW|831|mates|1r1r2k1/4Rpp1/1q5p/8/2Q4P/6P1/1p3P2/1R4K1 b - -|b6b4 c4f7 g8h8 f7g7
YceR6|831|lure|2r5/3q3k/Q2p2p1/3n2Pp/4R3/3P2P1/5P2/6K1 b - -|d5e7 e4e7 d7e7 a6c8
fX1hD|831|lure|8/2k5/Kb3N1p/1P2p1p1/3p2P1/5P1P/8/8 b - -|d4d3 f6d5 c7d6 d5b6
i9qWz|831|lure|r3rnk1/ppq2p1p/2p2pp1/5P2/3P1N2/2PQ3P/PP4P1/R4RK1 w - -|a1e1 e8e1 f1e1 c7f4
hBUbZ|832|mate|r1bq1rk1/pp1n4/2p1p2Q/3n1pN1/3P4/2PB4/PP3PPP/R3K2R b KQ -|d8f6 h6h7
3FKVA|834|pin|6k1/pp4p1/5nbp/2pq1p2/8/PPB5/3N3P/2R2BK1 b - -|f6g4 f1c4 g4e3 c4d5
I7c3U|834|fork|r6r/p3kpbp/1q2p1p1/1b1p4/5P2/2N5/PPP3PP/R2QR2K b - -|h8e8 c3d5 e7f8 d5b6
8qqjW|835|fork|8/p4k1p/1p2pN2/2p1P1p1/2P2n2/1P2r3/P4R1K/B7 w - -|f6h5 e3h3 h2g1 h3h5
CTYEb|835|reveal|6k1/p4p1p/2p1b1p1/3rP3/3b4/1PBB3P/PKP3P1/3R4 w - -|d3c4 d4c3 b2c3 d5d1
QnZ99|835|pin|8/1n5R/r1p2k2/1p1p1P2/1p1P4/3B2K1/5P2/8 w - -|h7b7 a6a3 b7c7 a3d3
1cTzo|836|skewer|8/2k4P/2p5/8/R7/p4P2/2PK4/7r b - -|h1h7 a4a7 c7b6 a7h7 a3a2 h7h1
yzPGu|836|fork|r1bqr1k1/pp2pp1p/3p2p1/6BP/1n2P1n1/2b2N2/PPPQ1PP1/2KR1B1R w - -|d2c3 b4a2 c1b1 a2c3
1TUSJ|837|pin|8/8/pkp5/1p6/5q1p/P6R/1P4P1/4B1K1 b - -|f4d4 e1f2 c6c5 f2d4
3rCLS|839|reveal|r2q1rk1/pb3pp1/2n2b1p/2p5/3pN3/6P1/PP1NPPBP/R2Q1RK1 b - -|c6e5 e4f6 d8f6 g2b7
EKKkY|839|fork|R7/6pk/7p/3n1K1P/6P1/8/8/8 w - -|f5e6 d5c7 e6d7 c7a8
dRFoT|839|skewer|6k1/R4p2/7R/p2r1p1p/1p3P2/1P4PK/P7/2r5 w - -|h6h5 c1h1 h3g2 h1h5
cs0jY|840|reveal|2k4r/ppp1qp2/3b1p1p/3Pn3/5Q2/5P2/PPP1BP1P/R3K2R w KQ -|e1c1 e5d3 e2d3 d6f4
3ovUP|841|mates|4r2k/3b2bp/1R4p1/2p5/2Pp1p2/B2P2P1/2Q2P1P/5qK1 w - -|g1f1 d7h3 f1g1 e8e1
VlSoS|841|reveal|3r1rk1/pppN1ppp/4p3/n1P3q1/8/P1PBP3/1P1Q2PP/R4RK1 b - -|d8d7 d3h7 g8h7 d2d7
YbE01|841|mate|r4rQk/3n2pp/p4p1N/1p2p3/5P2/P7/1q3BPP/2R2RK1 b - -|f8g8 h6f7
bJugk|841|mates|rnbq2k1/ppp3bp/3p2p1/3Pp1N1/4P1nP/1PP3P1/PB1N2B1/R4QK1 b - -|g7h6 f1f7 g8h8 f7h7
MHBqs|842|mates|5k2/pp3p1p/5p2/1b1P4/4NPQ1/4q3/PP4BP/6K1 w - -|e4f2 e3e1 g2f1 e1f1
Vpa3s|842|mates|3r4/2b2kpp/2p2pq1/4p3/2P5/3RQ1B1/PP3PPP/6K1 w - -|d3d8 g6b1 d8d1 b1d1 e3e1 d1e1
vfY4b|842|reveal|r3k2r/1p1bbppp/p3pn2/8/2PB4/2N2P2/PP4PP/1K1R1B1R b kq -|e8g8 d4f6 e7f6 d1d7
0WIHA|843|pin|3r3k/6p1/1b3p1p/p3p3/1nB1P3/5P1P/1P4P1/R3B2K w - -|a1a4 d8d1 h1h2 d1e1
1k99o|845|fork|5bk1/1pp3N1/p1p4p/8/7P/2BP3b/PPP1KP2/8 w - -|g7h5 h3g4 f2f3 g4h5
VZcN8|845|fork|r3q1k1/pp6/2p2p1p/2n1nN2/8/7P/PPPQ1PP1/R5K1 b - -|e8g6 f5e7 g8h7 e7g6
PtPzK|846|skewer|3rkb1r/p1p1q1pp/2p1p3/8/3Q4/8/PPP2PPP/RNB2K1R w k -|d4e3 d8d1 f1e2 d1h1
leqYX|846|skewer|4k2r/2Rp1p1p/4pp2/2p5/2P5/3BPb2/5PPP/6K1 b k -|f3c6 c7c8 e8e7 c8h8
sN9cR|846|fork|3rqrk1/ppp2pp1/3bb2p/3Nn3/4Pp2/1B3N1P/PPP1QPP1/R3R1K1 b - -|g7g5 d5f6 g8g7 f6e8
uZd8x|846|lure|r1b1r1k1/pp1n1p2/2p4p/4q3/2P1Np2/1Q3P2/PP4PP/3RR1K1 b - -|d7f6 e4f6 e5f6 e1e8
0KULE|847|fork|1bbr3k/5p1p/4q2N/1p2pN2/4Bn2/2P2Q1P/1P3PP1/5RK1 w - -|f3g3 f4e2 g1h2 e2g3
GIaVv|848|skewer|8/pR2N3/3k4/2p4p/4pPp1/4K1P1/6r1/8 w - -|e3e4 g2e2 e4f5 e2e7
Sg51K|848|mates|1rbq1r2/4npkp/2npp1p1/p1p5/1p2P1N1/3P2P1/PPPQNPBP/R4RK1 b - -|h7h5 d2h6 g7g8 g4f6
mz1wt|848|reveal|r2q3r/4bkp1/p1np1p1p/3P4/P3P1b1/5N2/5PPP/R1BQ1RK1 b - -|c6e5 f3e5 f6e5 d1g4
qYjH3|848|skewer|1r6/6kR/8/2p3P1/3nB1pP/1p1P4/8/7K b - -|g7f8 h7h8 f8e7 h8b8
VeqSz|849|mates|4r1k1/6p1/7p/2Qp4/1P6/2Pq1N2/r4PPP/3R1K2 w - -|d1d3 a2a1 d3d1 a1d1 f3e1 d1e1
b5AVc|849|fork|1b6/4N3/5r2/2B5/1P4P1/1k2K3/1P6/8 b - -|b3b2 c5d4 b2c1 d4f6
sjtke|849|fork|8/p4p1p/8/4nkP1/1PP4p/P7/3K4/6R1 w - -|c4c5 e5f3 d2e3 f3g1
EqAmp|850|fork|r5k1/1b3p1p/1p2p2q/1P4pn/3p3B/P2B1P2/2P1Q1PP/R4R1K w - -|h4g3 h5g3 h1g1 g3e2
C9NVS|851|fork|rn2kb1r/pbpq2p1/1p1ppn1p/5pNB/3P1P2/4P3/PPPN2PP/R1BQ1RK1 b kq -|e8d8 g5f7 d8c8 f7h8
T8ywQ|851|pin|r1bqkb1r/pppp2pp/2n2p1B/8/4P3/2Q5/PPP2PPP/RN2KB1R w KQkq -|h6f4 f8b4 a2a3 b4c3
Bf5Gk|852|mates|r1r3k1/pbqn1ppp/1pp1pn2/3p2N1/P1PP4/B1PBP3/2Q2PPP/R4RK1 b - -|h7h6 d3h7 f6h7 c2h7
zqG0C|852|mates|5rk1/5p1p/5P2/p1pQ3p/4p3/4K2P/6q1/5R2 b - -|g2f1 d5g5 g8h8 g5g7
cjjVB|853|fork|1r6/6k1/1N1p4/P2Pp3/1PR5/8/5PK1/1r6 b - -|g7f6 b6d7 f6f5 d7b8
p2iRZ|853|reveal|7k/p2b1p1p/1p1Nn1pP/3R4/3p4/5r2/PP6/1K5R b - -|e6f4 d6f7 h8g8 d5d7
syha6|853|queen|8/1p6/2p3P1/2k5/5p2/2bBpK2/8/8 b - -|c5d4 g6g7 d4d3 g7g8q
Gropw|854|skewer|r2q1b1r/p1p1k1pp/1p1npp2/4N3/Q2P4/2P1B3/P4PPP/R3K2R b KQ -|f6e5 e3g5 e7f7 g5d8
Rugcr|854|pin|2kr3r/1pp2p2/p1nbPq2/3p4/1P1P2p1/P1NBP3/2QN2Kp/R4R2 b - -|f6e6 d3f5 c6e7 f5e6
b34pL|854|fork|r2qkbnr/pp3ppp/3p4/2p1p3/3nP3/2Q3PP/PPPP1PB1/RNB1K2R w KQkq -|e1g1 d4e2 g1h1 e2c3
XmB0b|855|reveal|3qr1k1/r4pp1/p6p/1p1pp3/3PN1P1/P6P/4QP2/R3R1K1 b - -|e5d4 e4f6 g7f6 e2e8 d8e8 e1e8
g5f6q|855|mates|2rr2k1/pR3ppp/4p3/q7/8/5Q2/P1P3PP/1R5K b - -|a5a2 f3f7 g8h8 f7g7
kXF8z|855|fork|8/2pk1pp1/7p/PRb5/4PP2/6P1/6KP/3b4 b - -|c5a7 b5d5 d7c6 d5d1
u7eDB|855|skewer|8/3k4/1R6/4KP2/6P1/1p5r/8/8 w - -|e5f6 h3h6 f6e5 h6b6
zv14L|855|skewer|rn5r/2p2p2/ppPp1k2/3PpP1q/PPB2n2/6R1/1BQ3KP/5R2 w - -|f1f4 h5h2 g2f3 h2c2
6fZQB|856|mates|5r1k/5p1p/r4PpB/2pN4/1p1b4/8/6PP/5R1K b - -|f8d8 h6g7 h8g8 d5e7
EFU5h|856|mate|3rk2r/pPp1n2p/8/4npp1/1b1K4/P1N1P2N/5PPP/R1B4R w k -|c3d5 d8d5
hv0A6|856|skewer|4R3/pp6/2pk4/5p1p/7n/P5KN/1PPr2p1/8 b - -|h4g6 e8d8 d6e5 d8d2
vISKt|856|mates|4r1k1/p5pp/4Q3/3pP3/2pP4/2q5/P1r3PP/1R3RK1 b - -|e8e6 b1b8 e6e8 b8e8
gqrVs|857|mates|8/6Qp/3k4/8/4n3/8/PPq2PPP/4R1K1 w - -|g7h7 c2f2 g1h1 f2e1
7btB8|858|mate|rn2kb1r/1pQ1pppp/p4n2/7q/2B5/2N2b1P/PPPP1PP1/R1B1K2R b KQkq -|f3g2 c7c8
SFcEh|858|mates|2rr2k1/1p3ppp/p7/8/P1RRn3/1P2PpP1/5P2/5K2 b - -|d8d4 c4c8 d4d8 c8d8
XwNBJ|858|fork|r3r2k/5Qpp/4p3/pPq1N3/P7/2n5/5PPP/2R2RK1 w - -|e5f3 c3e2 g1h1 e2c1
KAJ27|859|skewer|7R/1r3k2/1p2p2p/5p2/2P2P2/8/P5K1/8 b - -|b7a7 h8h7 f7g6 h7a7
N9bI1|859|fork|3rk2r/ppp2ppp/8/3Pn3/4P1q1/8/PP1Q1PPP/RN3RK1 w k -|b1c3 e5f3 g1h1 f3d2
hXsne|859|reveal|rqb2rk1/1p2bpp1/p2p1n1p/4p3/1PP1N3/P2Q1NB1/5PPP/R4RK1 b - -|c8f5 e4f6 e7f6 d3f5
EhOLl|860|reveal|3r2k1/1q2ppb1/6p1/7n/4N3/1P3Q1P/6PB/5R1K b - -|h5f6 e4f6 e7f6 f3b7
Ffa8x|860|mate|4rrk1/pRp2p2/6B1/6pQ/2P5/4p3/q5PP/5RK1 b - -|a2c4 h5h7
GZyEx|860|mate|rn2kbnr/pp2pppp/2p5/3Nq3/6Q1/3p4/PP2PPBP/R1B1K1NR b KQkq -|c6d5 g4c8
juyns|860|pin|r1b1k2r/ppp1nppp/2q5/3p4/P3P3/2P1Q3/1P3PPP/RN2KB1R b KQkq -|d5e4 f1b5 c8d7 b5c6
kq0Mb|860|fork|2rq1k1r/pbNp1ppp/1p3n2/4Q3/4PB2/3B4/PPP2bPP/R3K2R w KQ -|e1f2 f6g4 f2g1 g4e5
WOXmj|861|queen|8/5p1p/PRP2kp1/r3b3/7P/6P1/5P2/5K2 b - -|e5d4 c6c7 d4b6 c7c8q
ipF1U|861|mates|8/5p2/5P1p/7P/3R4/2k5/P4r2/1K6 w - -|d4d6 f2f1 d6d1 f1d1
6nQLI|863|pin|2r1r1k1/1p3pp1/3q1n1p/1p1p4/1P6/P1R1PN2/3Q1PPP/2R3K1 b - -|f6e4 c3c8 e4d2 c8e8
Njyjv|864|mate|4rR1k/p3P1pp/1p5r/3Q3n/P7/6qP/1PP3P1/4R1K1 b - -|e8f8 e7f8q
ZvlhW|864|fork|8/8/5p2/6p1/1p4P1/2n2R1P/1k1K4/8 w - -|f3f6 c3e4 d2d3 e4f6
kGAbj|864|reveal|4r1k1/pppN1ppp/1n4b1/8/3R4/1B5P/PP3PP1/6K1 b - -|e8d8 d7f6 g7f6 d4d8
KZTdJ|865|mates|r7/p6p/1p1pN1pk/4b3/6K1/8/P1P5/5R2 b - -|a8e8 f1h1 e5h2 h1h2
EesWe|866|reveal|1r4k1/p3pp1p/6p1/3B4/2b2P2/6P1/Pb5P/3Q3K b - -|b8d8 d5f7 g8f7 d1d8
37QQC|867|fork|r2qk3/4n2r/1p1p3p/p1pPnp2/2P4Q/2B3P1/PP2NP1P/R3R1K1 w q -|e2f4 e5f3 g1h1 f3h4
5Iz14|867|pin|r4rk1/p1q1bppb/1pp4p/4pP2/4P1P1/1BN4P/PPP2Q2/3R1RK1 w - -|h3h4 e7c5 g1g2 c5f2
OeHdo|867|pin|rn2kbnr/pp3p1p/1qp1p1p1/3pP1B1/3P4/6Q1/PPP2PPP/RN2K1NR w KQkq -|g3c3 f8b4 g5d2 b4c3
VBNIF|867|queen|3rr1k1/1p2pbbp/1Np3p1/R1P1PpP1/1P2nB2/3pPP1P/1P6/4KBR1 w - -|f3e4 d3d2 e1f2 d2d1q
SoxoR|868|queen|3R4/2P2pk1/3Kp1p1/8/3P3p/2r5/8/8 b - -|h4h3 c7c8q c3c8 d8c8
Vd5IG|868|mates|r2qrnk1/1p2bpp1/3pB2p/4p1N1/p6P/P3P3/1BQP1PP1/1K1R3R b - -|f8e6 c2h7 g8f8 h7h8
cP0hv|868|fork|r2q1r2/ppbn3k/2p1bPp1/3p3p/2PPp2P/1P5N/P2BPPB1/R1Q1K2R b KQ -|d7f6 h3g5 h7h8 g5e6
0upTP|869|lure|3rr1k1/2p2ppp/p3q3/4p3/1Pp1P3/P2PBQ1R/5P1P/3R3K w - -|d3c4 d8d1 f3d1 e6h3
BkOFw|869|fork|2k4r/pppr1p1p/2q1p3/1NP3B1/2Q5/3P1PP1/P6P/b4K2 b - -|a7a6 b5a7 c8b8 a7c6
FaV2N|869|fork|3r1r1k/bp1q2p1/p2P1p1p/3Q4/1P1n1B2/PB6/5PPP/R4RK1 w - -|b3a2 d4e2 g1h1 e2f4
c91N1|869|lure|r4nk1/pp1q2pp/2p2p2/3p1n2/3P4/2PQ1NP1/PP3PP1/4RNK1 b - -|a8e8 e1e8 d7e8 d3f5
tQu7d|870|lure|2k5/2r3p1/2r5/P2p3p/3Bn3/P1n2N1P/2R3P1/5RK1 w - -|f1c1 c3e2 c2e2 c6c1
NH3G7|871|pin|2k2b2/1pp3pR/p7/3P4/1n6/6P1/3N2K1/8 b - -|b4d5 h7h8 c8d7 h8f8
ge7hB|871|mates|r4r1k/6pp/p1Q5/8/P3P3/2N1qR1P/1PP3P1/7K b - -|f8f3 c6a8 f3f8 a8f8
mDNTL|871|skewer|8/8/1p2Q3/3N4/p1b5/PkP1K3/8/5r2 w - -|e6e4 f1e1 e3f2 e1e4
zgOaZ|871|skewer|8/r7/3K3p/3RB3/4kP2/8/8/8 w - -|d6c5 a7a5 c5b4 a5d5
81eBe|872|mates|5rk1/5ppp/p1Q5/5q2/8/7P/Pr3PP1/3RR1K1 w - -|c6a6 f5f2 g1h2 f2g2
LtLL9|872|mates|2r3k1/1p2b1p1/pqnp3p/3Rpr2/1PP5/P1Q5/4BPPP/2NR2K1 w - -|e2g4 b6f2 g1h1 f2f1 d1f1 f5f1
HFZIv|873|fork|5b2/8/ppk2p2/4qN1P/4P3/1P2RKP1/8/8 b - -|e5e6 f5d4 c6d7 d4e6
WKlRi|873|mates|3r3k/6pp/p5q1/8/2QR4/5P1P/P5P1/7K b - -|d8d4 c4c8 d4d8 c8d8 g6e8 d8e8
dFIKO|873|fork|1k6/1p3p2/p3pNp1/nq2P3/3p1PP1/PPr5/KRPQ4/8 b - -|b5c5 f6d7 b8a8 d7c5
0zQMO|874|reveal|8/7p/6p1/3k1p2/1B3PP1/2P2K1P/r7/8 b - -|a2d2 c3c4 d5c4 b4d2
4sO9n|874|mate|1k2r3/1pp2pR1/p2p1B2/3P3p/2P4P/1P3P1Q/P2qr2P/6RK w - -|h3d7 e2h2
TsjNL|874|fork|8/6kp/p1b1P3/2pN2p1/2P5/6K1/P6P/8 b - -|g7g6 d5e7 g6f6 e7c6
9P7Sn|875|mates|6k1/6pp/2N1p2r/3p4/3P1p2/1r2PR1P/4K1P1/8 b - -|f4e3 c6e7 g8h8 f3f8
L3J7I|875|fork|6k1/5p2/6pp/P2p4/1n6/5PN1/3R1KPP/r7 w - -|d2b2 b4d3 f2e3 d3b2
XvD8S|875|mate|r2q1bnr/ppp1k3/2n4p/3P4/4PpQP/8/PPP3P1/RNB1K2R b KQ -|c6e5 g4e6
aEVK2|875|pin|rq2kbnr/p1p2ppp/2p5/4P3/3QP1b1/5N2/PPP2PPP/RNB1K2R w KQkq -|d4c3 f8b4 f3d2 b4c3
2U9Yz|876|mates|3r2k1/p1R2pp1/1p5p/3q4/5Q2/P7/1P6/1K6 b - -|d5d6 f4f7 g8h8 f7g7
bKFq5|877|fork|8/8/6p1/1n1Nkp1p/7P/5PK1/5P2/8 w - -|d5e3 f5f4 g3h3 f4e3
47hFv|878|fork|5qk1/p2r3p/1p1PbnpP/2p2p2/5Q2/2B1P1P1/1P1R1P1K/3R4 w - -|f4e5 f6g4 h2g1 g4e5
FJBxK|878|mate|3rqr2/ppp3kp/2nnbp2/4p1N1/2P4Q/2NP2PB/PP3P1P/R4RK1 b - -|e6h3 h4h7
zpNlm|878|mate|r1b1k2r/pppp2pp/5n2/8/1qBp4/3P1Q2/PPP2PPP/RN3RK1 w kq -|f1e1 b4e1
Dwwel|879|skewer|8/8/8/8/8/4k2R/r7/3K4 b - -|e3f2 h3h2 f2f3 h2a2
XI1zQ|879|mate|rnb2rk1/pp3Qpp/1qpp4/8/2BN4/2N5/PPP2PPP/R3R1K1 b - -|f8f7 e1e8
nhEt8|879|mate|1r1rn1k1/2q4p/4bbpB/3p4/4p1N1/QP5P/4B1P1/1R1R3K b - -|e6g4 a3f8
uT1sI|879|reveal|r1bq1rk1/1p2ppbp/p5p1/3Pn3/4P3/4BN1P/P1Q1BPP1/R4RK1 w - -|e3d4 e5f3 e2f3 g7d4
F2pdW|882|pin|1rq2rk1/4bpp1/3p2n1/1Ppn3p/2B1PP2/1P2B2P/3N1Q2/2R1K2R w K -|e4d5 e7h4 e1g1 h4f2
MG3lb|882|skewer|6r1/8/8/8/5p2/8/1R3k2/7K b - -|f2g3 b2g2 g3f3 g2g8
X69zL|882|mate|5r1k/pp4p1/2p1P2p/8/5n2/2NQ4/PPP2qPP/3R3K w - -|d3c4 f2g2
XTCeW|882|queen|8/8/p2BP3/8/1Pk4p/7p/6bK/8 b - -|c4d5 e6e7 g2f1 e7e8q
js24t|882|skewer|1k1r4/pn4pp/2R5/4p3/1PBr4/1P6/3N1P1P/4K2R w K -|d2f3 d4d1 e1e2 d1h1
JzNtw|883|pin|3r2k1/6pp/p4p2/1p1P4/5B2/P7/1bB2PPP/6K1 b - -|d8d5 c2b3 g8h8 b3d5
sDwA8|883|reveal|r1b2rk1/bpp2ppp/2n5/3qp3/p3N2P/2PP1Q2/PP3PP1/RNB2RK1 b - -|f7f5 e4f6 f8f6 f3d5
lTQDz|884|skewer|8/2kb1p2/4p3/2P1P1p1/8/1B2K1P1/8/8 b - -|c7c6 b3a4 c6c5 a4d7
CAR5x|885|mates|r4r1k/pp2n2p/3p1Nb1/3Pp1P1/2B4Q/5q2/PPP1N3/1K5R b - -|e7f5 h4h7 g6h7 h1h7
YzRse|885|pin|r1b1k1nr/ppp2ppp/2qp4/8/4P3/3BP3/PPP1Q1PP/RN2K2R b KQkq -|g8f6 d3b5 c8d7 b5c6
OBE3d|886|mate|2r1k2r/p1qnpQ1p/1p3bp1/2p1p1N1/8/3P3P/PPP2PP1/R1B2RK1 b k -|e8d8 g5e6
d0KCi|886|pin|5k1r/1b3p2/p1p1p3/1p2P2B/1P1P1P2/P2K4/6R1/8 w - -|h5f3 h8h3 d3c2 h3f3
fQ6GA|886|mates|r2q1kr1/p1pb3p/1p1p3p/n2P2N1/8/5Q2/P4PPP/R4RK1 b - -|f8g7 f3f7 g7h8 f7h7
kvoiC|886|pin|3r2k1/4Rpp1/7p/Q7/8/5qP1/5P1P/3rR1K1 w - -|e7e8 d8e8 e1d1 f3d1
G5uiB|887|lure|4Q3/pp4p1/q1nkpr1p/3p4/3b1N2/1P5P/P5P1/3R1R1K w - -|f4d3 f6f1 d1f1 a6d3
PaSOP|887|lure|8/p7/1p1r1k1p/3P4/P2R1bPP/1P3P2/5K2/8 b - -|f6e5 d4e4 e5d5 e4f4
BNqyE|889|mates|5r1k/3r1pp1/2R1p3/p2pb3/P7/3BP2P/5PP1/1R4K1 b - -|f8b8 b1b8 e5b8 c6c8 d7d8 c8d8
MwKnJ|889|mates|2rqk2r/pp2ppbp/3p2p1/2nNPb2/2P2P2/4B1Q1/PP4PP/1K1R1B1R w k -|b1a1 c5b3 a2b3 d8a5
s2Eox|889|skewer|2k5/4r3/2P5/1P4p1/5p2/1R1K4/8/8 w - -|b5b6 e7e3 d3c4 e3b3
19ZPS|890|reveal|2r2k1r/pp3ppp/2n2n2/1B1p4/8/8/P1PB1PPP/1K1R3R b - -|c6d4 d2b4 f8g8 d1d4
N1Me0|890|lure|3r2k1/pp3pbp/n1n1q1p1/2p1p3/P1N1P3/2P1BPP1/1P2Q2P/R5KB w - -|a1d1 d8d1 e2d1 e6c4
Iz5Vi|891|skewer|8/2b2p1p/6k1/5b2/3K4/5P2/5QP1/8 w - -|g2g4 c7b6 d4c3 b6f2
3dEyT|892|fork|r5k1/pp2rpq1/2p3pp/4p3/2BnP2P/2Q2RP1/PPP2P2/3R2K1 w - -|f3d3 d4e2 g1g2 e2c3
7IZul|892|queen|r5k1/pp5r/2p5/3pB3/3P1PP1/5Rp1/PP2p1Kp/4R3 w - -|f3g3 h2h1q e1h1 h7h1 g2h1 e2e1q
WWwX0|892|mates|5r2/7R/1k4p1/2n1r3/P1pR4/2P1P3/6PP/6K1 b - -|e5e3 d4d6 b6a5 h7a7 c5a6 d6a6
YNbHL|892|mate|r1bq2k1/ppp2ppp/2p5/8/3bN3/2P5/PP3PPP/R1BQ2K1 b - -|d4b6 d1d8
x4ciz|892|lure|rnb2rk1/pp3ppp/2pb1p2/3q4/8/P2B1N1P/1PP2PP1/R1BQ1RK1 b - -|c8f5 d3f5 d5f5 d1d6
ytCyB|892|reveal|r3r1k1/2p2pp1/pp1bbq1p/3p4/1P1N4/P2B4/1NP2PPP/R2QR1K1 b - -|f6d4 d3h7 g8h7 d1d4
L3QXi|893|reveal|r1bq1rk1/1pp1bppp/p2p1n2/6B1/2BQP3/2N5/PPP2PPP/R4RK1 w - -|c3d5 f6d5 c4d5 e7g5
uVLOw|894|fork|4r3/8/1Rp3pk/p6p/4P2r/P2PN3/1PP3K1/8 b - -|c6c5 e3f5 h6g5 f5h4
NqPVD|895|pin|1r3rk1/1p3qp1/p2p1n1p/2p1p3/2P2P1P/R5PB/1P2Q2K/7R b - -|e5f4 h3e6 b8e8 e6f7
l95fh|895|reveal|r4knr/pbp2ppp/1p1p4/2b1N3/Q1P1P3/B3P1P1/q4PBP/5RK1 b - -|d6e5 a3c5 b6c5 a4a2
lSbHn|895|mate|5Q2/1p1r4/p1n1p2R/4b1k1/2p4q/8/P4PP1/6K1 w - -|h6h4 d7d1
JgO4A|896|lure|1r4k1/2prbpp1/1p2p2p/p3P3/PqPBQ2P/1P3PP1/6K1/3RR3 w - -|e4c2 d7d4 d1d4 b4e1
PRI9q|896|reveal|r4rk1/p1pn1ppp/2Qb1q2/4p3/2Pp4/3P2P1/PP2PP1P/RN2K1NR w KQ -|g1f3 d6b4 e1f1 f6c6
Q2GSv|896|fork|r3kb1r/5p1p/p3p1p1/2pn4/2N1b3/2P3B1/PP1R2PP/4K1NR b Kkq -|f8h6 c4d6 e8e7 d6e4
UhlBx|896|fork|r6r/1b1k1ppp/p2pp3/1p6/4PP2/1NP5/P1P3PP/R2R2K1 b - -|b7e4 b3c5 d7e7 c5e4
jaOIf|896|mates|r1b2rk1/5pbp/p3p1pB/1p5P/4P3/5P2/qPPQN1P1/2KR3R w - -|e2c3 a2a1 c3b1 a1b2
rNVnU|896|pin|8/p2b3p/1p3kp1/2p5/4R3/P1P4P/6P1/7K w - -|g2g4 d7c6 h1h2 c6e4
JkgLe|897|fork|8/p6p/3k4/5p2/8/2BN4/rP2K3/8 b - -|d6d5 d3b4 d5c4 b4a2
HR7tT|898|pin|2r3k1/2P2pp1/p2r3p/3p4/3P2P1/8/5PP1/1RR3K1 b - -|d6d7 b1b8 d7c7 b8c8 c7c8 c1c8
P7NG5|898|reveal|2kr2nr/p1p1qppp/2pb4/8/8/4Pb2/PPPN1PPP/R1BQ1RK1 w - -|d2f3 d6h2 f3h2 d8d1
lKC6s|898|fork|1r3k2/2rn1p2/R2p2pp/NP2p3/2P1P3/3K3P/5PP1/2R5 w - -|a5c6 d7c5 d3c3 c5a6 c6b8 a6b8
vfSR8|898|fork|3r1r2/pp3kpp/1bp1bq2/6B1/3P4/2PQ1N2/PP3PPP/R5K1 b - -|f6g6 f3e5 f7g8 e5g6
y4OP1|898|queen|8/4K2k/3NPP2/7q/8/8/7P/8 b - -|h7g8 f6f7 g8h7 f7f8q
8UR9y|899|fork|r1r3k1/6p1/2p1p1Np/p1P2p2/3PnP1R/8/6PP/3R2K1 b - -|a5a4 g6e7 g8f7 e7c8
j1pww|899|mates|5r1k/5Npp/p3B2q/1p1P2r1/7n/5PQP/P6K/1R3R2 b - -|f8f7 g3b8 f7f8 b8f8
j8muC|899|fork|3k3r/ppp2ppp/4p3/6q1/2N2n2/2PP1Q1b/PP3PP1/R3NRK1 w - -|f3g3 f4e2 g1h2 e2g3
q3xDY|899|lure|r1b2rk1/pp1n1pp1/2p1pn1p/q1PpN3/3P3B/P1P5/4PPPP/R2QKB1R w KQ -|e5d7 a5c3 d1d2 c3a1
d7pQ5|900|mates|k7/p7/4p3/3p4/2q1p3/PpP1P2P/1P1K2P1/1Q6 w - -|b1e1 c4d3 d2c1 d3c2
uuBih|900|queen|8/8/8/2p2P2/4K3/2kp4/R1n5/8 w - -|a2a8 d3d2 f5f6 d2d1q
cKo8R|902|pin|r1bqkb1r/p4ppp/1p2pn2/3p4/2pQ4/5PPN/PPP1P1BP/RNB1K2R w KQkq -|e1g1 f8c5 c1e3 c5d4
Ldaqq|903|mates|2R5/8/8/5p2/5P2/5kP1/r7/5K2 w - -|c8b8 a2a1 b8b1 a1b1
hjmxP|905|mate|r1bqkb1r/4nppp/p1n1p3/1N1pP3/B2Q4/5N2/PPP2PPP/R1B1K2R b KQkq -|c6d4 b5d6
kfzFg|905|reveal|r3r1k1/pp4pp/4n3/3q4/3PR3/B4Q2/PPP2PPP/6K1 b - -|e6d4 e4e8 a8e8 f3d5
0nQpV|906|mate|r2q1rk1/pbp4p/1p1ppP1Q/7p/3P4/2NB1P2/PPP5/R3K1N1 b Q -|d8f6 h6h7
BFywY|906|skewer|8/8/4r1k1/3p4/3P2p1/2PbB3/4pK2/7R b - -|e6c6 h1h6 g6f5 h6c6 e2e1q f2e1
kBILa|906|fork|8/2r5/R3pk1p/5p2/1Npb4/7P/2K5/8 b - -|d4c5 b4d5 f6e5 d5c7
qV9do|909|reveal|r2qr1k1/pp4pp/2p2p2/3p1b2/3Pn3/P1PQ2B1/2P1BPPP/R4RK1 w - -|f2f3 e4g3 h2g3 f5d3
E7YPd|911|fork|r1bq1bnr/2p4p/pk1p4/1p1Bp1N1/3nP1Q1/8/PPP2PPP/RNB2RK1 w - -|g4g3 d4e2 g1h1 e2g3
scb7U|911|reveal|r1bq2k1/2p2pbp/p3rnp1/1p6/3pNPP1/P2BPQ1P/1PPB4/2KR3R b - -|c8b7 e4f6 e6f6 f3b7
mM6DG|913|fork|8/7r/2p2k2/4np2/1NP5/pP5P/P3R2K/8 w - -|e2f2 e5g4 h2g2 g4f2
xWEl1|913|reveal|7r/2p1n1k1/3pp2N/1p2p1K1/1P2r3/6PR/8/7R b - -|e7f5 h6f5 e6f5 h3h8 e4g4 g5f5
CaWuu|916|queen|8/1p6/p5P1/2k1n3/2p2N2/P6P/1PP1K2b/8 b - -|h2f4 g6g7 e5f7 g7g8q
CrMY6|916|fork|1r4k1/1p3pp1/p4b1p/3B4/P7/2Pn1PNP/1P3PK1/R7 w - -|a1b1 d3f4 g2f1 f4d5
Whhzm|916|reveal|r1b2rk1/1pq1bp1p/p5p1/3pn3/3N3P/2PBBP2/PPQ3P1/2KR3R w - -|e3f4 e5d3 d1d3 c7f4
eFmRW|916|fork|5k2/5r1p/p4n2/1p4Q1/1Pp4P/P4P2/5K2/8 w - -|h4h5 f6e4 f2e1 e4g5
emoc3|917|lure|2r1k2r/1p1qnpp1/p3p2p/3pP3/3P4/2NQ1N2/5PPP/R1R3K1 w k -|c3a4 c8c1 a1c1 d7a4
wnfSB|918|reveal|2rq1rk1/5pp1/p2ppbp1/np6/P1pPb3/2P1B2P/BP3PPN/R2QR1K1 b - -|f6g5 e3g5 d8g5 e1e4
N1oWz|919|reveal|r1b1k2r/pp3pp1/3bpq1p/3p1P2/3Nn1P1/3B4/PPP4P/RNBQK2R b KQkq -|f6d4 d3b5 e8f8 d1d4
Qt50A|919|mates|4r3/ppp3pk/4r1p1/8/2nP3q/2PQ2R1/PP2R2P/3K4 b - -|e6e2 d3g6 h7h8 g6g7
g7vIS|920|reveal|r3r1k1/pp4p1/1bp1bp1p/5q2/4RN1P/3Q2B1/P1P3P1/1R5K b - -|e6d5 e4e8 a8e8 d3f5
huHzv|923|fork|r3k1nr/ppq2pp1/2n1p2p/1BbpPb2/3P1P2/P4N1P/1PP3P1/R1BQK2R w KQkq -|d4c5 c7a5 b2b4 a5b5
hpoY1|924|queen|8/8/P2k2p1/4p1K1/4r2P/5B2/8/8 b - -|e4e3 a6a7 e3f3 a7a8q
kavFY|924|reveal|3rr1k1/pp3ppp/2nb4/2p4q/5P1P/2P3P1/PB1PRK2/R2Q2N1 b - -|d6f4 e2e8 d8e8 d1h5
xilVn|924|skewer|8/8/K3Q3/6p1/8/7k/8/7q b - -|h3h4 e6h6 h4g3 h6h1
cgMZZ|925|fork|rnb1k2r/ppq3pp/3bpp2/1N1p4/5B2/3n1NQ1/PPP2PPP/2KR1B1R w kq -|f1d3 d6f4 c1b1 f4g3
Yzxbn|926|pin|2kr1b1r/Qpp2pp1/2q2p2/3p4/6b1/P5P1/1PP1P1BP/RNB2RK1 w - -|a7d4 f8c5 c1e3 c5d4
chHxF|926|pin|rnbq1r2/pp1p2kp/2pNpbp1/8/2PP4/5Q2/PP3PPP/2KR1BNR w - -|f3e3 f6g5 c1b1 g5e3
kF5vG|926|mates|r2qrk2/pQ1n3p/2N3pb/5b2/8/1BP5/P2P1PPP/R1B1K2R w KQ -|e1f1 f5d3 f1g1 e8e1
bjssE|928|mates|r7/8/3R2kp/P5p1/8/P6P/6PK/4b3 b - -|g6h5 g2g4 h5h4 d6h6
d0fub|928|mates|5r1k/p1P3pp/2p5/8/2B2Bb1/4Q1Pq/PPP4P/RN2b2K w - -|e3e1 g4f3 h1g1 h3g2
uNE3z|928|mates|8/2P3pp/3R1pk1/r3p3/4P3/2P2P2/2r3PP/5K2 w - -|c7c8q a5a1 d6d1 a1d1
471XE|929|queen|b7/P2N4/8/8/8/4Kpk1/8/8 w - -|d7b6 f3f2 b6a8 f2f1q
pNn3J|929|mate|7r/2PQ4/1p3p1k/p1b3pp/2B3n1/2N3qP/PPPP1PP1/R1B2RK1 w - -|c3e4 g3h2
sz8TT|929|mates|2r4k/pp3Qbp/2q3p1/5nB1/3r4/8/PP3PPP/4RRK1 b - -|d4d7 e1e8 c8e8 f7e8 g7f8 e8f8
CbIHG|931|fork|4r1k1/1p5p/p2p1Rp1/4p2b/1P2q3/PQ5P/6P1/7K b - -|g8g7 b3f7 g7h6 f7e8
FUvuK|932|mate|8/5p2/4p1kp/p5p1/R1pb2K1/4r3/6PP/3R4 w - -|d1d4 f7f5
uP8KS|932|fork|r2q1rk1/pppn1ppp/8/8/4N3/1B1QKb1P/PPP3P1/R6R w - -|e3f3 d7e5 f3e3 e5d3
wdLfv|932|queen|8/2B5/8/p4k1p/P2K4/2p4P/8/4b3 w - -|c7a5 c3c2 a5e1 c2c1q
Gfs4M|933|reveal|4r1k1/5p1p/b4bp1/qNpPn3/P7/1B3N2/1P2QPPP/4R1K1 w - -|e1d1 e5f3 g2f3 e8e2
fSo1J|933|mates|1r5k/1b1qN1rR/p2p1B2/8/4P3/5P2/1PP3P1/1K1R4 b - -|h8h7 d1h1 d7h3 h1h3
opKrE|933|skewer|8/n6b/3r1pkP/p1pP2p1/PpK1B3/1P6/8/4R3 b - -|g6h6 e1h1 h6g7 h1h7
p6bRW|935|fork|r2qr1k1/pR4pp/8/1B3pN1/3np3/B7/b1P2PPP/2Q3K1 w - -|b5e8 d4e2 g1h1 e2c1
9T4wU|936|fork|2r1r1k1/pp4p1/2q3pp/3N4/3RP1P1/P1P4P/1P4B1/1K1R4 b - -|e8d8 d5e7 g8f8 e7c6
BklKB|936|lure|2r2rk1/p5pp/1p2pp2/3p4/3PnP1P/5N2/PP4P1/2R1R1K1 b - -|c8c4 c1c4 d5c4 e1e4
a7REN|936|fork|r2qr1k1/pb2pp1p/1p1p2pB/4n2P/2BbP2P/2N5/PPPQ1P2/R3K1R1 w Q -|d2d4 e5f3 e1f1 f3d4
eIySi|936|pin|2r2rk1/pp1q2b1/6np/2p1Pp2/2Pp4/1Q1P4/PP3PBP/R3R1K1 b - -|d7e6 g2d5 g6f4 d5e6
gHfgs|936|fork|8/8/7R/1P1knP2/6K1/6P1/1r6/8 w - -|g4g5 e5f7 g5g6 f7h6
2ARQe|937|reveal|r1b1k1nr/pp1pqpb1/2p5/4n1pp/8/1P2PN2/PBP1BPPP/RN1Q1RK1 w kq -|b1d2 e5f3 d2f3 g7b2
TFP8U|937|mate|r1b2rk1/pp2ppb1/3p2p1/3Nn3/3NP1P1/4BP2/PP2K3/R6R b - -|e7e6 d5e7
7Ra84|938|lure|4r3/2p3pk/2b2p2/2B2q1p/2P4P/1P2QP2/P5P1/4R1K1 w - -|e3f2 e8e1 f2e1 f5c5
CDbC3|938|mates|8/1R5p/5Kpk/1p6/2b2pP1/1pP2P1P/1r6/8 b - -|b2e2 g4g5 h6h5 b7h7
ru25s|938|reveal|r3k2r/1pp1bpp1/p3p3/3qn3/4NBp1/2P5/PP2B1P1/R3QRK1 b kq -|d5e4 e2b5 a6b5 e1e4
S8Fgl|939|reveal|rn2kb1r/pp2pppp/2p1b3/3nP3/2B5/8/PPP2PPP/RNBK2NR w kq -|b1c3 d5c3 b2c3 e6c4
TB7hN|939|fork|8/4r3/1p1p3k/4b3/P2NP2p/3K4/8/6R1 b - -|h4h3 d4f5 h6h5 f5e7
lDIYE|939|fork|1r2k3/1pR1n3/p4N2/6p1/7p/5P2/PP5P/1K6 b - -|e8f8 f6d7 f8f7 d7b8
ucEtL|939|queen|2R5/6k1/5p2/2P1r2p/7P/3p2P1/5P2/5K2 w - -|c5c6 d3d2 c8d8 e5e1 f1g2 d2d1q
zHEqC|939|lure|8/5k2/6R1/6P1/6K1/8/r7/8 w - -|g4h5 a2h2 h5g4 f7g6
JAWkt|941|mates|7k/1p4R1/p4p1P/3p1b2/2r5/2K5/PP3P2/4R3 w - -|c3b3 f5c2 b3a3 c4a4
wVMJy|941|fork|r3kb1r/p1p1qppp/1p3n2/1Qnpp3/P3P3/5P2/1B1P1KPP/1N3BNR b kq -|c7c6 b5c6 f6d7 c6a8
8chzR|942|reveal|r4rk1/ppp1b1pp/5p2/3qpb2/P3N3/3PBQ1P/1PP2PP1/R3R1K1 b - -|f5g6 e4f6 f8f6 f3d5
S5kSQ|942|fork|2k5/pp2Rpp1/1q5p/2p4n/2P2b2/2B2N2/PP3PP1/1K1R4 w - -|e7f7 b6g6 b1a1 g6f7
2U0TF|943|skewer|8/1pp1k2p/p4rp1/8/PPP5/4K1P1/7P/3R4 w - -|e3d4 f6d6 d4e5 d6d1
ZidZv|943|skewer|8/2k5/8/4p1R1/p3K1P1/2P5/1r6/8 w - -|g5e5 b2e2 e4f4 e2e5
sQOlJ|943|pin|2r2r2/p4pqk/3p3p/1p2b1pP/4P1P1/3B4/PP1Q1P2/1R2K2R w K -|b2b3 e5c3 e1g1 c3d2
84pfm|944|mates|r4rk1/p1p2Rpp/4Q3/8/3qp3/7P/PP4P1/5R1K b - -|f8f7 e6f7 g8h8 f7f8 a8f8 f1f8
hcJK1|944|pin|8/4q1k1/p1p2ppb/1p1p1b1p/1P1P1N1P/P4PB1/1P3QP1/6K1 w - -|f4e2 h6e3 g3f4 e3f2
q6N9v|944|reveal|r2r2k1/1pp1qpp1/1p1p3p/8/4nPn1/1NN4P/PPP1Q1P1/1K1R3R w - -|h3g4 e4c3 b2c3 e7e2
vdyRz|944|skewer|4rk2/5r2/7R/R5P1/7n/KP6/P7/8 b - -|h4f5 h6h8 f8g7 h8e8
68gKY|945|mates|r3r3/ppp2pkp/6p1/3NqnQ1/1P6/P7/2PR1PPP/3R2K1 w - -|g5f4 e5e1 d1e1 e8e1
6oqAl|945|mates|8/7R/1P4k1/P4pp1/8/5PKP/1r6/8 w - -|h7d7 f5f4 g3g4 b2g2
GHDuQ|945|lure|r5k1/pppq2pp/5r2/4p3/3n4/3P1B2/PPP3PP/R2Q1R1K w - -|f3g4 f6f1 d1f1 d7g4
h5lMa|945|mates|8/6pk/3R4/7p/4NK2/5P2/r5rP/8 b - -|g2h2 e4g5 h7h8 d6d8
Xi8cw|946|queen|4R3/2P2p2/2r2k2/8/3K1p2/4p3/8/8 b - -|c6c1 c7c8q c1c8 e8c8
3MYsK|947|mates|rnbqk2r/pp1pp1bp/2p3p1/6BR/2BPp3/2N5/PPP2PP1/R2QK1N1 b Qkq -|g6h5 d1h5 e8f8 h5f7
Aak6l|947|mates|4r1k1/1p4p1/1q1rp2N/p2n1p2/Pn6/2B1PQ2/1P3PPP/R2R2K1 b - -|g7h6 f3g3 g8f7 g3g7
RZQGw|947|skewer|5r2/1R3p2/p4bp1/P2k4/5P2/5K2/1P3P1P/8 b - -|d5c6 b7b6 c6d7 b6f6
r7z6v|947|reveal|8/5p1k/1Q4pp/3bq3/8/8/6PP/6RK w - -|b6c5 d5g2 h1g2 e5c5
3LGJY|948|lure|8/1p1r1k1p/p1p1R3/4K1P1/7P/2P5/PP6/8 w - -|h4h5 d7d5 e5f4 f7e6
LriT2|948|mates|r4rk1/p3b2p/b1n1pnRP/q2p4/1p6/P1N1B3/1PQ2P2/2KR4 b - -|h7g6 c2g6 g8h8 g6g7
DN8XS|950|fork|2kr1b1r/pp2pppp/1q1p1n2/2p5/2P1P3/2P3Q1/PP2NPPP/R1B2RK1 b - -|f6e4 g3g4 e7e6 g4e4
bU4ei|950|fork|1k1r4/5ppp/1B2p3/8/8/7P/rPR2KP1/8 b - -|d8d6 b6c7 b8c8 c7d6
dFjVo|950|mate|r3kn1r/pbp2Npp/1p2p3/4P3/2Pq3n/3B4/P1PB2PP/R2Q1R1K w kq -|f7h8 b7g2
e6ZSI|951|fork|r1q1k1nr/4n3/1p4pb/1NppPp1p/3P3P/2PN2Q1/PP3PP1/R4RK1 b kq -|c5d4 b5d6 e8f8 d6c8
sPyy0|951|pin|rnbqk2r/ppp1bp1p/6p1/3pP3/8/2P3Q1/PPP3PP/R1B1KBNR w KQkq -|c1h6 e7h4 e1c1 h4g3
4BAPp|952|fork|3r2k1/2b2qpp/p1Q2p2/2P1pN2/1P3n2/P2r3P/2R2PP1/4R1K1 b - -|f7g6 f5e7 g8f7 e7g6
f8Tkx|952|fork|r1b1k2r/1p1pqppp/p1n5/4P3/2B2B2/2P3P1/P1P4P/R2QK2R w KQkq -|e1g1 e7c5 f1f2 c5c4
hYUVu|952|mate|4r3/p2R3p/kp3R2/8/1BP5/5P2/Pr4PP/6K1 w - -|b4a3 e8e1
u4LNl|952|mates|1b3rk1/ppq2pp1/2p5/5p2/3PNP2/2P1BQ1r/PP4R1/R5K1 b - -|h3f3 e4f6 g8h8 g2h2 f3h3 h2h3
uKtlK|952|mate|2k3r1/ppp1pp1p/2n2b2/1B1b4/8/P1P1BN2/1P3PKP/R4R2 w - -|g2h3 d5e6
z5NmO|952|mates|8/N3R2p/8/2p2p2/8/5kP1/Pr5P/6K1 w - -|a7c6 b2b1 e7e1 b1e1
BLbg2|953|skewer|8/8/4b2p/p3k3/7P/P3K1P1/P7/1B6 w - -|e3d3 e6f5 d3c4 f5b1
tUH7i|953|skewer|7R/8/4p3/3pP1k1/r7/2K5/8/8 b - -|g5f4 h8h4 f4e5 h4a4
w5KZ1|953|pin|4r3/pp2n1k1/5rpp/4Q2q/P1P2p2/1P5P/5R1K/4R2B w - -|f2f4 h5e5 e1e5 f6f4
BXz7w|955|reveal|r3kbnr/ppqnpppp/2p5/5b2/3PN3/3B1N2/PPPB1PPP/R2QK2R b KQkq -|g8f6 e4f6 d7f6 d3f5
puz5y|955|mates|1r4k1/pbpp3p/1p1P4/8/5ppq/1B3Q1N/PP5K/8 b - -|g8h8 f3c3 h4f6 c3f6
uQzZQ|955|mates|5rk1/1p3p2/p1p1b1Bp/4P2n/7q/P1P2P1P/1P1rN1QK/4R1R1 b - -|f7g6 g2g6 h5g7 g6g7
xpwKq|955|fork|2r2rk1/ppb2ppp/3q4/2p5/3nNPQ1/7P/PP4PN/2R2RK1 b - -|d6d5 e4f6 g8h8 f6d5
XZWsA|956|lure|4qr1k/pp4pp/3p1n2/2p1p3/4P3/1PPP3P/PB2Q1P1/5RK1 b - -|f6h5 f1f8 e8f8 e2h5
tQ4HP|956|reveal|rn1q1rk1/b1p1nppB/p7/3PB3/1Pp3b1/2P2N2/P5PP/R2Q1R1K b - -|g8h7 f3g5 h7g8 d1g4
bWKN7|957|fork|3rk2r/1Q3pp1/1P3n2/4R3/3pPBbp/6P1/2q4P/4R1K1 b - -|e8f8 b7e7 f8g8 e7d8
IIyM1|958|skewer|8/7R/1p1k4/pBpb1p1P/P7/1P6/1KPr4/8 b - -|d5e4 h7d7 d6e6 d7d2
wQzQd|958|lure|r5k1/1R3pp1/1pb3p1/5n2/1P2N3/2P3P1/5PBP/6K1 w - -|b7b6 a8a1 g2f1 c6e4
bGAgr|959|lure|rn2k2r/ppp2ppp/b4q2/3P4/P7/8/1P2PPPP/R2QKBNR w KQkq -|b2b4 f6c3 d1d2 c3a1
UrQgR|960|skewer|8/2p2B2/1p1b3P/4p1K1/8/p1k5/7r/R7 b - -|c3b2 a1a2 b2c3 a2h2
srPRP|961|pin|r1bqkbnr/1p1p1p1p/p1n1p1p1/8/2B1P3/4QN2/PPP2PPP/RNB1K2R w KQkq -|e3c3 f8b4 a2a3 b4c3
zGl1I|961|skewer|8/p5k1/6pp/8/6PP/PPR2K2/2P4r/8 w - -|h4h5 h2h3 f3e2 h3c3
2u4pV|962|mate|8/5p1k/p5pp/1p2b3/1P6/PNq4P/5PP1/1Q4K1 w - -|b1a2 c3e1
Ma9lr|962|skewer|8/4kp2/2p1p3/2Np1b2/PP1P1P2/r7/3K3R/8 w - -|a4a5 a3a2 d2c3 a2h2
UmvQn|962|fork|r2qk2r/1b2bp2/p2pB1pp/1pp4n/4P1Q1/P1NP4/1PP2PPP/R1B2RK1 b kq -|f7e6 g4g6 e8d7 g6h5
XFQQA|962|pin|1r6/8/3PR1pk/4P2p/4P3/r6P/1p4P1/1R4K1 w - -|d6d7 a3a1 g1h2 a1b1
3SQZK|963|lure|r3rnk1/p3ppb1/1p1p2p1/3P2qp/2PNQ3/4P1N1/P4P1B/1R3RK1 w - -|e4f4 g5f4 e3f4 g7d4
KBQ6q|963|mate|2k4r/pp3Q2/2p1p3/3pN3/8/6rq/P1P3P1/4RR1K w - -|g2h3 h8h3
vapIM|963|mates|8/pb2Q2p/1pp3pk/3P1p2/2P2P2/1P4P1/P4qBP/7K w - -|e7b7 f2e1 g2f1 e1f1
S2vVN|964|fork|r2r3k/3n1Bp1/p1b4p/4P3/3pN3/3Q2Pq/5P1P/2R1R1K1 w - -|c1c6 d7e5 e4c5 e5d3
9JTw3|965|mate|r1b2r1k/ppp1q2p/2np3Q/8/3PB3/2P2N1P/P4PP1/R4RK1 b - -|e7e4 h6f8
S0n39|965|skewer|5r2/P5k1/R6p/5Kp1/6P1/7P/8/8 w - -|f5e6 f8f6 e6d7 f6a6 a7a8q a6a8
JZdAR|966|reveal|r2q1rk1/ppp1npp1/3b3p/8/3n3B/2N2B2/PP3PPP/R2Q1RK1 w - -|d1d4 d6h2 g1h2 d8d4
iBCgR|966|mates|r2q1r2/ppp1npkp/1n4p1/3p1b2/3P2N1/P1PB1Q1P/1P1N1PP1/R4RK1 b - -|f5d3 f3f6 g7g8 g4h6
uPv3s|966|reveal|2rrk3/p4p1p/1p2pp2/2n5/3N4/1P2PPP1/P5KP/2RR4 w - -|g2f2 c5d3 d1d3 c8c1
RtWak|967|fork|rn3rk1/ppp2pbp/3p2q1/3Np3/4P1b1/3P1NP1/PPP1BP1Q/R3K3 b Q -|c7c6 d5e7 g8h8 e7g6
Rxbit|967|mate|3q1rk1/1b1n1ppp/p1r5/1p2bN2/4PB2/3B2QP/PP3PP1/1R2R1K1 b - -|e5f4 g3g7
mOjZI|967|fork|8/5k2/2p2P2/3bR3/1p1p4/P2P3K/2r5/5R2 w - -|a3b4 d5g2 h3g4 g2f1
Btorv|968|lure|3r4/pp1kp1bp/2Rp2p1/3n4/4Q3/1P6/P4PPP/6K1 b - -|d7c6 e4c4 c6b6 c4d5
ZR0JD|968|pin|6k1/p5pp/B2q1p2/4n3/1P3Q2/P6P/5PPK/8 w - -|a6c4 e5c4 f4d6 c4d6
ij4c5|968|skewer|7k/8/2p1RpBP/3p1Np1/p2P2P1/2PK4/5P2/1q6 w - -|d3e3 b1e1 e3f3 e1e6
bhlOv|969|mate|3rr1k1/pp1q1ppp/5b2/2p5/2P5/1P1b1B2/P1Q2PPP/1RBR2K1 w - -|d1d3 e8e1
cfFZN|969|mate|rn2r2Q/ppp2pk1/3q2p1/8/2B1b3/2P2Q2/P4PP1/R4K1R b - -|e8h8 f3f7
iCQRn|969|fork|4r1k1/6pp/4p3/4R3/2p2N2/2P1BnPK/7P/8 w - -|e5e6 f3g5 h3g4 g5e6
20hlg|970|pin|5rk1/1p2qpp1/p2bp3/3p4/5PN1/1P2Q2P/P3R1P1/R5K1 w - -|g4e5 d6c5 a1c1 c5e3
ZP1oA|970|mates|r1b1k1r1/pp3p2/2pp4/3Pp2P/PPP1P3/3B1Pp1/6P1/2RQRK1q w q -|f1e2 h1g2 e2e3 g2f2
ILJWJ|971|lure|r4bnr/pp1Bk1p1/4p3/5pp1/7P/1NP5/PP3PP1/2KR3R w - -|h4g5 h8h1 d1h1 e7d7
NEfjd|971|mates|3r2k1/pp3ppp/5P2/6q1/4b3/4r3/PBQ3PP/3R1R1K b - -|d8d1 c2c8 d1d8 c8d8
W9OWO|971|pin|1k5r/p1q4p/1pb3p1/4pp1n/2B5/BP3P2/P4NPP/3Q3K b - -|h5f6 a3d6 h8d8 d6c7
mqTZW|971|pin|8/4p3/1kqp3p/8/1p6/5rB1/6QP/4R2K w - -|g3f2 f3f2 g2c6 b6c6
p80M8|971|reveal|r3r1k1/1p3pp1/p1q2b1p/3p4/8/4RP2/PP1Q1BPP/2R3K1 b - -|c6b6 e3e8 a8e8 f2b6
DtIZj|972|mate|8/8/8/6p1/8/5QkP/4Kp2/2q5 b - -|g3h4 f3g4
B5mqd|973|pin|r4rk1/p1p3pp/Q1p2b2/3q4/3Pp3/8/PPP3PP/2KR1B1R b - -|a8b8 f1c4 g8h8 c4d5
E7Vun|973|lure|7r/4b3/R3pk2/5pNp/3PpP2/2P1P3/1rBK4/8 b - -|h5h4 a6e6 f6g7 e6e7
MKIzD|973|pin|r1b2rk1/ppq3pp/2nbpp2/1Bp5/7B/2P2N2/PPPQ1PPP/R3K2R w KQ -|e1c1 d6f4 h4g3 f4d2
5xDKH|974|lure|rk5r/1p2q3/p6p/3Bn3/P3P1p1/2Q5/1PP2RPP/6K1 b - -|h8f8 f2f8 e7f8 c3e5
MAX0K|974|lure|8/5pk1/p4r2/1p5b/3N4/1P2PP2/P3K3/2R5 w - -|c1c6 h5f3 d4f3 f6c6
NtORR|974|pin|4r2k/p3r1p1/Pp2N2p/2b5/3N4/2P1R1P1/6PP/4R1K1 w - -|c3c4 c5d4 e6d4 e7e3 e1e3 e8e3
fmayt|974|reveal|2R5/1p1r1p1k/p3qbpB/4p2p/1P2P3/P3Q2P/5PP1/6K1 w - -|h6f8 d7d1 g1h2 e6c8
xIQXe|974|skewer|3r3k/1p5p/6p1/8/1P2p3/pB1p2KP/P5P1/5R2 w - -|g3f4 d8f8 f4e4 f8f1
JtpoR|975|queen|5B2/6b1/8/8/8/5pk1/3K4/8 w - -|f8g7 f3f2 d2e2 g3g2 g7e5 f2f1q
fXGEI|975|mate|1r3r1k/5p1p/1b1p1qpQ/p1p5/2P1BP2/1P5P/P5P1/R4RK1 b - -|b6d8 h6f8
0tms1|977|pin|2rq1b1r/p2k1ppp/np2p3/3p4/2P2B2/6P1/PP1Q1PBP/R3K2R w KQ -|c4d5 f8b4 e1g1 b4d2
n1qqF|977|fork|5b1r/3qk1pp/p1Nnp3/8/8/1Q6/5PPP/2R3K1 b - -|e7f7 c6e5 f7e7 e5d7
D7u2C|978|mates|r4r1k/p1p3pp/2p5/4R3/8/1P5Q/PBq2PPP/R5K1 w - -|e5h5 c2f2 g1h1 f2f1 a1f1 f8f1
d31oz|978|fork|1k3q1r/p5pQ/1N1N1pP1/4pP2/3pP3/1P1P4/PKP5/8 b - -|h8h7 b6d7 b8c7 d7f8
v0AGi|978|fork|5r1k/ppp2qp1/3p4/4P2p/3P2Nb/4Q3/PPPB2PP/R5K1 w - -|g4f2 h4f2 g1h1 f2e3
YDkPy|979|mates|r4rk1/ppp2ppp/6b1/8/q5PQ/2B2P2/PPP4P/2KR1B1R w - -|c1b1 a4c2 b1a1 c2d1
DenE3|980|fork|r1bk2r1/pppp2pp/5q2/4N1B1/Pn2P3/8/2P2PPP/bN1Q1RK1 b - -|f6g5 e5f7 d8e7 f7g5
ERFK1|980|queen|8/2p3p1/P4pKp/3k1P2/8/1P2p3/6PP/8 b - -|e3e2 a6a7 e2e1q a7a8q
JNURR|980|pin|2r3k1/4Rpp1/5q1p/2pQ1P2/1p6/1P5P/2P2PP1/r3R1K1 w - -|e7e8 c8e8 e1a1 f6a1
lJQaI|980|skewer|8/3k2N1/pPp4p/4K3/1P6/P5P1/7P/2b5 w - -|a3a4 c1b2 e5e4 b2g7
q6POZ|980|lure|r1b2rk1/1p3ppp/4pb2/8/pq1N4/4B1P1/1P3PBP/1R1Q1RK1 w - -|d1d2 b4d2 e3d2 f6d4
qhTVX|980|fork|8/8/4b3/4rkBp/R7/6K1/5PP1/8 b - -|f5g5 f2f4 g5g6 f4e5
r0k7i|980|mates|4r1k1/1Q4p1/p4pP1/7p/3p2n1/P7/1P1R2P1/4q1BK b - -|e1d2 b7f7 g8h8 f7e8
Qpmx5|981|mates|2kr1r2/1p2p3/6Q1/2pqP2p/p7/2P1R1PP/PP2P2K/R7 w - -|e3d3 f8f2 h2g1 d5g2
dwHdZ|982|mate|2k2b1r/1pp2pp1/p6p/4Q3/2q5/5B2/2P1NPKP/3r3R b - -|d1h1 e5e8
E7snb|983|pin|r3kb2/pp1n1p2/2p3pr/q2pPp1p/2PP3P/5N2/PP3PP1/R2QKB1R w KQq -|d1d2 f8b4 e1c1 b4d2
suU3A|983|mates|3Nr1k1/b2R2p1/p3N2p/8/1n6/8/6PP/4K3 b - -|b4c6 d7g7 g8h8 d8f7
JxRKR|984|mate|1r6/6kp/3r1pp1/4p3/4n3/2P1P2P/RPR1NPP1/5K2 w - -|f2f3 d6d1
5StnO|985|fork|rn2k1nr/pbpp1ppp/1p2p1q1/4P3/3P4/2B2N2/PPP2PPP/R2QKB1R w KQkq -|f3h4 g6e4 f1e2 e4h4
JWclN|985|pin|2rr2k1/4R1p1/6qp/3bQp2/1P6/5N2/P4PPP/R5K1 w - -|a1d1 d5f3 d1d8 c8d8
ieQ9E|985|mates|r2q1r2/ppp3kR/3pB1p1/3P2P1/2P1n3/8/PP1Q4/R3K3 b Q -|g7h7 d2h2 h7g7 h2h6
yTC9l|985|mate|5r1k/pp4pp/7r/2p1Q3/1q6/5BK1/P5P1/2RR4 w - -|d1d6 b4h4
Ll8pe|986|skewer|8/7k/5KR1/7p/5P2/8/8/2r5 w - -|f6g5 c1g1 g5f6 g1g6
WAHiF|986|mates|8/pk1n2QR/1p3P2/2q5/6P1/P1pp2p1/2P5/1RB3K1 w - -|g1g2 c5f2 g2h3 f2h2
AaAxD|987|fork|8/4n3/4Pk2/2R2P2/r1P2K2/8/8/8 w - -|c5c7 e7d5 f4e4 d5c7
MjMRq|987|lure|8/8/8/4Bk1p/4p3/6K1/7P/8 w - -|e5f4 h5h4 g3g2 f5f4
QSoFD|987|fork|3r2k1/p1r2b1p/1p3p1B/nB2pP2/4N2q/4Q1P1/P6P/1R5K b - -|h4g4 e4f6 g8h8 f6g4 f7d5 h1g1
SpOCj|987|mates|1k4r1/pppQ1p2/2p3b1/4q1N1/P6n/1P1P4/2P2P2/4RR1K b - -|e5g5 e1e8 g8e8 d7e8 g5d8 e8d8
ELgcy|988|reveal|r3k2r/p3nppp/1qp1p1b1/3pP3/3N1P2/P1P1B3/2P3PP/R2Q1RK1 b kq -|e7f5 d4f5 g6f5 e3b6
J090l|988|lure|8/7p/2p2pp1/pp2k3/4P3/1P1K1P1P/Pb3PN1/8 b - -|b2d4 f3f4 e5d6 d3d4
t2DOj|989|mates|3r2k1/pB3pp1/P6p/7q/4PP2/6Pn/6QP/2r2R1K w - -|f1c1 d8d1 c1d1 h5d1 g2f1 d1f1
069H6|990|pin|3r2k1/3P1pp1/1r5p/8/8/8/6PP/2RR3K b - -|b6b7 c1c8 b7d7 c8d8 d7d8 d1d8
EvUpJ|990|reveal|r1r3k1/1p4pp/8/2qpp3/3N2P1/P1RP4/1B3Q1P/6K1 b - -|c5d4 c3c8 a8c8 b2d4
MQMYo|990|fork|8/6k1/8/2K3Bp/2P1r2P/1r6/5R2/8 b - -|b3c3 g5f6 g7h6 f6c3
VwXC5|990|reveal|2n2rk1/1p1q1ppp/p1p2b2/2PB4/3n4/PPN4P/1B1Q1PP1/4R1K1 w - -|d5e4 d4f3 e4f3 d7d2
b81Iu|990|skewer|8/1p2pk1Q/p1np1b2/8/2q5/7P/P5K1/8 b - -|f7e6 h7g8 e6d7 g8c4
05jkW|992|mate|2Q5/k3r1R1/1pp5/p2p4/P2P4/2P2P2/5K1q/6R1 w - -|f2f1 h2e2
bD1lE|992|lure|4r1k1/r3qpp1/p2p3p/1p1P1P2/3Q4/P6P/1P4P1/2R1R1K1 b - -|e7d7 e1e8 d7e8 d4a7
gYi0X|992|fork|r4rk1/1bp2pqp/1p2p1pQ/p3R3/3P4/2PBR3/P1P2PPP/6K1 w - -|h6g5 f7f6 g5g4 f6e5
s1X4I|992|skewer|6Q1/1p1q4/1bp1kp1p/5N2/P7/7P/5PP1/6K1 b - -|e6f5 g8g4 f5e5 g4d7
nqRFb|994|lure|6k1/5p1p/3Q1pp1/4r3/2P5/1q4PP/5P2/3R2K1 w - -|d6d3 e5e1 d1e1 b3d3
zcJnr|994|pin|5rk1/1pp3p1/2pb4/p3P1p1/8/P3R1qP/1PP2P2/R5K1 w - -|f2g3 d6c5 g1h1 c5e3
7by1H|995|mates|5bk1/6p1/pN5p/4P3/3r4/8/PP3RPP/6K1 w - -|b6c8 d4d1 f2f1 f8c5 g1h1 d1f1
O2KCh|995|queen|5r2/1KP1k3/8/2P3p1/8/8/5P2/8 b - -|g5g4 c7c8q f8c8 b7c8 g4g3 f2g3
cu9GS|995|mates|r5k1/6pp/N4p2/8/2bBP3/1r3P2/5RPP/R5K1 w - -|a6c5 a8a1 d4a1 b3b1 f2f1 b1f1
2JEUo|996|mates|1k1rr3/1bp3p1/p1p1p2p/2N5/3q1P2/1R3Q2/PPP3P1/2K4R w - -|f3c6 d4d2 c1b1 d2d1 h1d1 d8d1
IzHxD|996|mates|6k1/6p1/4KPP1/3pB3/2bP4/1q6/8/q7 b - -|a1b1 f6f7 g8h8 f7f8q
1khVg|997|fork|5r2/p1q1p1kp/1p1p2p1/2p3Q1/1P6/P1PP1r1P/5P2/R3R1K1 b - -|c7d7 e1e7 f3f7 e7d7
fR7wC|997|pin|1R6/5k2/1b4p1/1P4Kp/5p2/3n1P2/8/8 b - -|b6c7 b8b7 f7e6 b7c7
ylnJ2|997|mates|r1r4k/5Qpp/1p6/4n3/4R3/8/PP4qP/1K2R3 w - -|e4e5 g2c2 b1a1 c2c1 e1c1 c8c1
OxLwE|998|pin|rn2kb1r/ppp2pp1/4pn2/3q1b1p/Q2P4/4P2P/PP2BPP1/RNB1K1NR b KQkq -|d5c6 e2b5 a7a6 b5c6
2d8Ve|1000|mates|rnb1k1nr/ppp2ppp/8/5q2/8/2NP4/PP1N1KPP/R1BQ1B1R w kq -|f2g1 f5c5 d3d4 c5d4
88F1p|1000|plan|r3kb1r/pp2n1pp/1qpp1p2/4n3/2P1P3/1PN2N2/P1P3PP/R1BQ1RK1 w kq -|d1d4 e5f3 f1f3 b6d4
SyN8O|1000|skewer|rnb1kb1r/ppp3pp/4p3/4p1B1/2B5/2P5/PPP2PPP/2KR3R b kq -|f8c5 d1d8 e8f7 d8h8
VxWLP|1000|pin|rnb1kb1r/ppp1pppp/5n2/8/2q5/2N3N1/PP1P1PPP/R1BQKB1R b KQkq -|c4c6 f1b5 c8d7 b5c6
YIgB6|1002|reveal|r1q2rk1/pp2b2p/2pp2p1/5N2/4PpQ1/1P1P4/1PP2PP1/R3R1K1 b - -|c8e6 f5h6 g8g7 g4e6
e92Rk|1002|fork|r7/2B4k/4qr1p/5ppQ/8/5P2/3n2PP/2RR2K1 w - -|d1d2 e6e3 g1h1 e3d2
ovSVu|1002|free|2kr4/1pp3pp/8/1n6/P1R1Pp1P/2p2P2/2r2NP1/R5K1 b - -|b5a3 a1a3 c2c1 g1h2
vQxhH|1002|fork|r2qkb1r/ppp2ppp/1n2p3/4Pn2/2P5/5N2/PP1B2PP/RN1QK2R b KQkq -|b6c4 d1a4 c7c6 a4c4
GMR18|1003|reveal|rn3rk1/1p3p2/p2bpn1p/4N1p1/3P4/2N3BP/PP2RPP1/2R3K1 b - -|b8d7 e5d7 f6d7 g3d6
yaxRE|1004|queen|1R6/8/7P/2r3P1/k3PK2/8/p7/8 w - -|b8a8 c5a5 a8a5 a4a5 f4f5 a2a1q
tZxzy|1005|mates|1nk2r1r/1R1pn3/1P2pp1q/1p6/3PP3/3B1pP1/2P2R1P/Q5K1 b - -|c8b7 a1a7 b7c8 a7c7
FZ85B|1006|reveal|r4rk1/2q1bppp/p3pn2/3pn1B1/1P6/1BP2P2/P1Q2PPP/RN3RK1 w - -|g5f4 e5f3 g2f3 c7f4
IqmFp|1011|reveal|8/5p1k/2Q1p1p1/1p1r3p/1P2q2P/4P1P1/5P2/5RK1 w - -|f1c1 d5d1 c1d1 e4c6
gAorT|1011|mates|r1b1k2r/pp1p2pp/1qn2n2/2b1p3/4Pp1B/1PP5/P2N1PPP/R2QKBNR w KQkq -|h4f6 c5f2 e1e2 b6e3
TC3ET|1012|plan|8/p1RQ4/k4p2/3p2pp/2pP4/8/K4P2/4q3 b - -|e1f2 a2a3 f2e3 a3b4 e3d2 b4c5
aXpjz|1012|trade|r4rk1/bp3pp1/p1n3qp/2P5/1P1pb2N/P2Q3P/5PP1/RB3RK1 w - -|h4g6 e4d3 b1d3 f7g6
ydOVA|1012|plan|8/2k5/2p5/P1Kp4/1P6/r1P4R/8/8 w - -|h3h6 a3c3 c5d4 c3c4 d4d3 c4b4
16SL1|1014|mates|1r2n1k1/2rRQpR1/pq2p2p/1Np1P3/2P2P2/P7/1P3P1P/2K5 b - -|g8g7 e7f7 g7h8 f7h7
6ePyo|1015|queen|8/1b6/1P1K1B2/7p/4kp1P/8/8/8 w - -|d6c7 f4f3 c7b7 f3f2 b7c7 f2f1q
1Ovje|1016|mates|5r1k/2p3p1/6q1/B7/3P4/P5rp/5P2/R2Q1RK1 w - -|f2g3 g6g3 g1h1 g3g2
IqKnF|1016|pin|2r5/8/p4kp1/P2Bpb1p/1KP4P/2P2P2/4R3/8 w - -|d5b7 c8b8 b4c5 b8b7
K8gHq|1017|pin|1r4k1/1p4bp/6p1/1R3p2/P1q5/1Q2P2P/2r2PP1/1R4K1 b - -|c2c1 b1c1 c4b3 b5b3
AoH1v|1018|queen|8/8/8/2KPp3/p1P1Pp2/5P2/1k1N4/3b4 w - -|c5b4 a4a3 d5d6 a3a2 d6d7 a2a1q
Uw0KL|1018|fork|8/2R2p2/4p2p/3p1p1k/2n5/3KPP2/6P1/8 w - -|c7f7 c4e5 d3d4 e5f7
xUvPP|1018|trade|7r/pbN3k1/1p2pp2/6p1/5n2/2P2PQ1/PP3KP1/4RB1q b - -|f4h3 g2h3 h1f3 g3f3
BbTUb|1020|plan|5bk1/2QNqp2/3np1p1/3b3p/P2B1P2/4P2P/6PK/8 b - -|d6f5 d7f6 e7f6 d4f6
Cm3ME|1020|plan|4r3/kp6/p1P5/3P1p2/2P2Q2/6P1/2q2PKP/8 b - -|b7c6 f4c7 a7a8 c7c6
T2YqM|1020|lure|5k2/pp2rpp1/5n1q/2p4P/2Pp4/5P2/PPP3Q1/1K4RR w - -|g2g5 e7e1 g1e1 h6g5
YTxcA|1020|mates|2k1b2r/pp3q2/3bp3/7p/3PBn2/2P5/P5PP/R1BQ1RK1 w - -|d1b3 f4e2 g1h1 f7f1
CupoP|1021|reveal|r1b1r1k1/p1qn1pp1/1pN4p/3p4/7b/2QN1P2/PPP3PP/1K1R1B1R b - -|h4f6 c6e7 f6e7 c3c7
0W1zc|1023|skewer|6k1/5pp1/4p2p/Q2pP3/p7/rq4P1/1PR2P1P/1K5R w - -|b1c1 a3a1 c1d2 a1h1
63ZIO|1024|fork|8/8/5p2/1R3kpp/2KP1n2/5N1P/6P1/5r2 b - -|f5e4 f3d2 e4e3 d2f1
sxDiu|1024|fork|8/6R1/1p6/p1p4p/Pr4pk/1PK5/6PP/8 b - -|b4f4 g2g3 h4h3 g3f4
IFrtx|1025|mates|8/ppp2R2/6pk/2r1P3/5KP1/8/8/8 b - -|a7a5 g4g5 h6h5 f7h7
PPDlE|1027|plan|8/6p1/8/3k3p/1p3P1P/3K4/P7/8 w - -|f4f5 d5e5 d3e3 e5f5
VbZfE|1028|mates|7R/kpp5/p7/8/3p4/1P1P1qP1/P1PQrP2/6K1 w - -|d2f4 e2e1 g1h2 f3h1
AG8Hy|1029|lure|8/4bppk/p4q1p/1pp2r2/4pPQ1/2P1B2P/PP5K/3R4 b - -|e7d6 d1d6 f6d6 g4f5
h925w|1029|mates|6k1/Q3R2p/1Np2ppq/8/3p1P2/5P1K/P6P/5r2 w - -|h3g3 f1g1 g3f2 h6h2
Emvqf|1030|pin|5rk1/pp4pB/4p3/4B3/6nq/PN5P/1P2Kb2/R6R b - -|g8h7 h3g4 h7g6 h1h4
pP311|1030|free|2b5/p5kp/4p1p1/2ppRr1P/6Q1/2q5/P1P2PP1/4R1K1 w - -|e5f5 c3e1 g1h2 e6f5
KRDeS|1032|mate|8/5R2/2p3p1/p7/P3R1kP/3n2P1/6K1/3q4 b - -|g4h5 f7h7
0cUUb|1033|mates|r4rk1/5qp1/3b3p/p3B3/P3R1Q1/2P5/6PP/R5K1 w - -|e5d6 f7f2 g1h1 f2f1 a1f1 f8f1
gHpeQ|1033|skewer|5r2/1b6/p5kp/1p1pPP2/8/2P1K3/PP6/6R1 b - -|g6f5 g1f1 f5e5 f1f8
sEmqk|1033|fork|rnbkr3/ppp3pp/8/8/2B1n3/4PN2/PP1N1PPP/R3K2R w KQ -|e1c1 e4f2 d2e4 f2d1
GDvyk|1034|fork|r1b1rk2/5p2/5q2/p3p1NQ/1bPpP2P/3B4/5PP1/1R4K1 b - -|c8d7 g5h7 f8e7 h7f6
7QFy0|1035|plan|3r1rk1/ppp4p/6p1/2q1Pp2/5P1b/1QPB1R1P/P3N1P1/7K b - -|c5d5 d3c4 d5c4 b3c4
kvuBc|1035|reveal|r1bq1rk1/pp3pp1/2p1pb1p/4N3/2PP4/3B4/PP3PPP/R2Q1RK1 b - -|d8d4 d3h7 g8h7 d1d4
qkLgd|1035|plan|8/5p2/1p2k1p1/6P1/1KP2P2/8/8/8 b - -|e6f5 b4b5 f5f4 b5b6 f4g5 c4c5
rxjo8|1036|mates|r1b2nk1/pp3p1B/2p2b1Q/3p2N1/3P4/6qP/PPP3P1/3R2K1 b - -|f8h7 h6h7 g8f8 h7f7
w70fM|1036|skewer|8/2k5/1p2PR2/8/p1BP1pb1/P1P5/1PK2r2/8 w - -|c2d3 g4e2 d3e4 e2c4
FEqmV|1037|mate|r1b3nr/pp3ppp/2k1p3/1N6/1PB5/4P3/P1P3PP/2KR3R b - -|a7a6 d1d6
y43cn|1037|reveal|2brr1k1/2b3pp/2q2p2/4p3/2P1N2Q/2P2P2/1B4PP/R4RK1 b - -|c6c4 e4f6 g7f6 h4c4
XezJJ|1039|reveal|8/p1r5/1pB5/4Rppk/6b1/4K3/P4B2/8 w - -|e5e6 f5f4 e3e4 g4e6
0sFTV|1040|fork|r5kr/pp2q3/5bp1/P2Q3p/2PB4/2P4P/6P1/5R1K b - -|g8h7 d4f6 h8f8 f6e7
WGNWP|1040|fork|rr4k1/p1Q1bppp/2N1q3/3p4/5B2/7P/PP3PP1/R5K1 b - -|b8c8 c6e7 g8f8 e7c8
nHEwG|1040|mate|r4rk1/pb3pp1/4p3/2p3qp/1PB1P3/P3nK2/5PP1/RNBQ1R2 w - -|c1e3 g5g4
6Vc28|1041|trade|1qrb2k1/1r3pp1/4p2p/1R6/2nP4/3B4/1Q3PPP/1R4K1 w - -|b5b7 c4b2 b7b8 c8b8
bvBri|1041|pin|8/8/5R2/q1p3k1/2B4p/1P5P/6PK/8 w - -|f6d6 a5c7 h2g1 c7d6
8yykV|1042|reveal|2r3k1/r5pp/1pBRbp2/1P6/8/6P1/5P1P/2R3K1 b - -|e6h3 c6d5 g8f8 c1c8
tjdJe|1042|lure|6k1/p3r2p/3q1pp1/2p3Q1/3p4/P2P3P/5PP1/2R3K1 w - -|g5c5 e7e1 c1e1 d6c5
mA2IV|1043|plan|r4rkb/4p2p/6pP/1p2q1P1/2ppPNQ1/pP1P4/P6B/2KR4 b - -|f8f4 h2f4 e5c5 g4e6
tUtu5|1044|mates|2r3k1/5bpp/8/q7/P2Q4/2N1B3/1r3PPP/2R3K1 w - -|c3e2 c8c1 e2c1 a5e1
ztOD8|1044|mates|2rq1rk1/1p1b1p2/p3pnp1/3pP2p/7P/P1NQP1R1/1PB2PP1/1R2K3 b - -|f6h7 g3g6 f7g6 d3g6 g8h8 g6h7
6jpWd|1047|pin|r1b1kbnr/pp3p1p/1qp1p1p1/8/2B1P3/5Q2/PPP2PPP/RNB1K2R w KQkq -|f3c3 f8b4 c1d2 b4c3
FLcsU|1047|mate|5b1r/1prknNpp/p3pp2/4p3/8/5P2/PPP2P1P/2KRR3 b - -|d7c8 d1d8
NH0WR|1048|fork|3r4/1bq2pk1/p3pNpp/4P3/PpB2P1P/1Pn3Q1/6P1/R6K b - -|d8d2 f6e8 g7g8 e8c7
Nl0Po|1048|lure|2r3k1/1p3pp1/7p/4p3/2NqP3/7P/P1Q3P1/3R3K b - -|d4c4 d1d8 c8d8 c2c4
k6bND|1048|pin|3r3r/1Q2n1kp/3q1p2/3pP3/6P1/6B1/PP6/5RK1 b - -|d6c5 g3f2 c5c8 b7e7
rvT56|1049|mates|5k2/pp2bP2/8/3qp3/8/2P1B3/2P1R3/2K3R1 w - -|e2f2 e7a3 c1b1 d5b5 b1a1 b5b2
AlAK8|1050|fork|r5k1/1R3p2/3p1Bp1/p1pP3p/P1n1r3/7P/2P2P2/1R4K1 b - -|c4e5 b7b8 g8h7 b8a8
XlT1J|1050|free|6r1/5kP1/6R1/5P2/6K1/8/8/8 w - -|f5f6 f7g6 f6f7 g6f7
gEici|1050|pin|r2qkb1r/p1p2p2/1pn1p2p/5p2/3PN3/6P1/PPPQNP1P/R3K2R w KQkq -|d2c3 f8b4 e1c1 b4c3
1eAie|1053|plan|2r2rk1/pp1q1ppp/8/2npP3/3Q4/5N2/PP3PPP/2R2RK1 b - -|f8d8 c1c5 c8c5 d4c5
Zgelg|1053|trade|7r/5pk1/4pnp1/p2pN3/2qP4/2P3P1/P2Q1PK1/1R6 b - -|f6e4 e5c4 e4d2 c4d2
qO9GE|1054|pin|8/8/4q1kp/1PR5/1K6/P1P5/8/8 b - -|h6h5 c5c6 g6f5 c6e6
r8zvS|1054|queen|8/8/8/3PKp2/2p5/1kP3P1/4bP2/8 b - -|b3c3 d5d6 c3b3 d6d7 c4c3 d7d8q
Y2Cng|1056|plan|8/7p/2pb4/p2k1p2/P2B1P2/1P2K2P/8/8 w - -|d4b6 d6c5 b6c5 d5c5 e3d3 c5b4
Cz25Q|1058|lure|1r6/1p2k2p/1R1bpnp1/p1p1p3/P1P3R1/2N1B2r/1P3P1P/7K b - -|f6d7 e3g5 e7f7 b6d6
Ryphl|1058|mates|8/3P4/5p2/5P1p/4P2P/1p6/p1k5/K7 w - -|d7d8q b3b2 a1a2 b2b1q a2a3 b1b3
Xkbpv|1058|plan|r7/1Q3kpp/pn1Pq3/1p6/2p2P2/6PP/1P6/5R1K b - -|f7g6 f4f5 e6f5 f1f5
WeHxa|1059|reveal|r1bqr1k1/ppp2ppp/8/4P3/8/2PB4/P1PQ2PP/R4RK1 b - -|e8e5 d3h7 g8h7 d2d8
csjcx|1059|skewer|1k1r3r/p1b2ppp/2p1pn2/2P5/2N5/1PP2N2/1Pb2PPP/R1B1K2R w KQ -|b3b4 d8d1 e1e2 d1h1
hPTmZ|1059|pin|8/5p1p/6p1/k1N1b3/P7/1K3P1P/6P1/8 w - -|b3a3 e5d6 a3b3 d6c5
RfLAZ|1060|mates|2k1r3/1pp1P3/p2p1B2/6pp/PP3nq1/3PQ1N1/5P2/2R1RK2 w - -|c1c4 g4h3 f1g1 h3g2
WmacY|1060|pin|8/8/2R3p1/1p5k/2bP1P2/P3K3/1n6/8 b - -|c4d5 c6c5 h5g4 c5d5
ZPz9z|1060|reveal|4r1k1/2p4p/R4pp1/1p1Pb1q1/2p1r3/2B2QPP/PP3P1K/3R4 w - -|f3e4 e5g3 f2g3 e8e4
ClMJM|1061|skewer|4Q3/8/3p1pk1/p2q4/6Pp/1P6/P6K/8 b - -|g6g5 e8h5 g5f4 h5d5
bvWKS|1061|plan|8/r5kp/q5p1/2pB4/3b1P2/1P2r1P1/P2Q2KP/3R1R2 w - -|a2a4 e3e2 d2e2 a6e2
RA2b8|1063|mates|r4rk1/1bq1bppp/p3p3/2p4Q/4N3/3B2P1/PPP2P1P/R4RK1 b - -|c7c6 e4f6 g7f6 h5h7
n8EKs|1063|pin|4k2r/1p3pbp/p2r2p1/3Pp1q1/P3P1B1/1P2Q2P/5P1K/2R2R2 b k -|g5d8 c1c8 e8g8 c8d8
R2Xt9|1064|fork|r1b1k2r/1pp2p2/p1np3q/2b1p1pB/2P1N3/3PP1P1/PP3P2/R1BQ1RK1 b kq -|h6h5 e4f6 e8e7 f6h5
vOiYh|1064|mates|2q3k1/2P2p1p/1p2p1pP/rN3b2/2P2P2/1P4P1/1K2N3/3R4 b - -|a5b5 d1d8 c8d8 c7d8q
0MRGA|1066|pin|8/8/8/1p3k1p/1Pb2P1P/2N2K2/8/8 w - -|c3e4 c4d5 f3e3 d5e4
bZkue|1066|queen|8/7p/6p1/5k2/2Rp1P2/p1p2K1P/8/8 w - -|c4d4 c3c2 d4c4 a3a2 c4c2 a2a1q
WcKlP|1067|lure|8/5k2/2R1bp1p/5p2/1r2pK2/4N3/2P2PP1/8 w - -|e3f5 e4e3 f4e3 e6f5
hkYVC|1067|mates|r3k2r/pR3pp1/2n1p3/2b2q2/N4P2/3p1B1P/P2B2P1/3Q1RK1 w kq -|g1h1 h8h3 g2h3 f5h3
0vkxh|1068|mate|1r5k/p4Qbp/5B2/4p3/2B5/3P3P/P5PK/4q3 b - -|g7f6 f7f6
JWtvh|1068|trade|1R6/8/5N2/3p4/3P2P1/4K3/1pr5/2k5 b - -|b2b1q b8b1 c1b1 f6d5
lDePh|1068|fork|4k2r/rpp1q1p1/p1nppn1p/P3p3/1P2P2N/1QPP4/5PPP/RN3RK1 b k -|f6e4 h4g6 e7f6 g6h8
CkXJI|1069|fork|2kr1q1r/ppp3p1/2np1n1p/3Np3/4P3/4B3/PPP2PPP/R2Q1RK1 b - -|f6e4 d1g4 c8b8 g4e4
Ieo2B|1069|reveal|5rk1/6pp/3qp3/pp1p2Q1/2pPb1B1/2P3PP/PP1B2n1/4R1K1 b - -|d6g3 g4e6 g8h8 g5g3
kUIsM|1069|reveal|5rk1/p1pq2pp/1p3p2/2bp1N2/6Q1/8/PPP2PPP/4BK2 b - -|g7g6 f5h6 g8g7 g4d7
P5JL0|1070|lure|2Q5/p5pk/7p/2p1q3/5r2/3P3P/P5P1/2R4K w - -|c8c5 f4f1 c1f1 e5c5
rEYYv|1070|lure|6k1/5p2/1r2p1p1/7p/3P1P2/b2KP2P/1pN3P1/1R6 b - -|b6b3 d3c4 b3b6 c2a3
H5C4Q|1071|mate|r1R1kr2/3n2Qn/3pB1p1/4p3/p3P1P1/5P2/1PP5/qNK3N1 b q -|a8c8 g7d7
LpzsV|1072|mates|6rk/pp3p1p/2p2p2/1qb1pN2/4P2Q/1P4P1/P2r1PKP/5R2 b - -|b5d3 h4f6 g8g7 f6g7
iEX6U|1072|plan|1k2r1r1/2qpbp2/Bp2p2Q/3bP3/3B1PPp/P6P/1PP5/2KR2R1 w - -|f4f5 e7g5 h6g5 g8g5
Nnw9u|1073|queen|5k2/5p2/p3r3/1p4Q1/5K1P/1P6/P1P1p3/8 w - -|g5d8 e6e8 d8d4 e2e1q
UvdNd|1074|fork|2N5/8/p7/8/1Pb3pP/2k2K2/8/8 w - -|f3g4 c4e6 g4g5 e6c8
cSOWi|1074|trade|r6k/2b4p/2p1p3/p1Pp3r/3P1pRq/1P1b1P2/P3Q2P/R4B1K w - -|g4h4 d3e2 f1e2 h5h4
CEOzL|1076|mates|r2r2k1/pp4p1/2p2nB1/2b2N2/6RQ/8/PP1q1PPP/R5K1 w - -|g4f4 d2d1 a1d1 d8d1
2ohjX|1077|fork|r3k2r/p4pp1/1b1p3p/2p5/P1P2B2/3P3P/1q4P1/R2Q1RK1 w kq -|f4d6 b2d4 f1f2 d4d6
UIm6L|1077|pin|6rk/1R1Q2pp/p3P3/2rp2q1/8/P4p1P/5PP1/4R1K1 w - -|g2g3 c5c1 d7f7 c1e1
hGMdI|1077|plan|1k1r3r/pp1q1p2/5n2/3p4/3P4/1P2PQpp/PB1N1P2/2R2RK1 w - -|f3f6 h3h2 g1g2 d7h3
8Kn9e|1078|queen|5k2/8/6p1/2P2pP1/5P2/1K1R4/6rp/8 w - -|d3h3 g2g3 h3g3 h2h1q
E6arq|1078|plan|rnbq1rk1/ppp3pn/3p1pP1/b2Pp3/2B1P3/2P2N2/P4PPK/RN1Q3R b - -|h7g5 f3g5 f6g5 d1h5
sSUFL|1079|lure|4kr2/8/pp2q1p1/2p1p3/P2rQ2N/3P3P/1P4P1/4RR1K w - -|e4e5 f8f1 e1f1 e6e5
uHfrh|1079|skewer|3k4/R5K1/8/8/8/8/8/7r w - -|g7f7 h1h7 f7e6 h7a7
WQOXb|1080|plan|r5k1/p3Qpbp/1q3np1/1p6/P5b1/6P1/1PP2P1P/R1B1R1K1 b - -|a8e8 e7e8 f6e8 e1e8 g7f8 c1h6
p6CMO|1080|mate|2kr3r/ppp2ppp/8/4Pb2/2P5/4PN2/PPN2nPP/R1K2B1R w - -|h1g1 d8d1
EsySi|1082|mates|r4r2/ppp3kp/2n3p1/4N3/7q/1QPPR2B/PP3PPP/R5K1 w - -|e5c6 h4f2 g1h1 f2f1 a1f1 f8f1
wJPMc|1082|reveal|rn3rk1/1b2b1pp/p7/1p1qNp2/2pP4/2P2P2/PBB1Q1PP/R4RK1 b - -|b8c6 e5c6 b7c6 e2e7
c6vua|1083|skewer|1Q6/8/4K3/2P2q2/6k1/8/8/8 w - -|e6d6 f5f4 d6d7 f4b8
AqJYJ|1084|mates|4k3/p1r5/Q1bRq3/2P1p3/1P3n2/P4N1P/5PrK/6R1 w - -|g1g2 e6h3 h2g1 h3g2
KvKm0|1084|trade|3rr1k1/5pBp/6b1/p5q1/1p1Q4/1B4NP/PP3PP1/3R2K1 w - -|g7f6 d8d4 f6g5 d4d1 b3d1 e8e1
rG3tA|1084|free|2r3k1/p5pp/r3p3/q1P2p2/3PbB2/6P1/P3Q2P/R3R1K1 b - -|a5c3 e2a6 c3d4 f4e3
6heIA|1085|mates|2rqrk2/p7/1p5Q/4P3/P1Pp4/3n4/1P1N2KP/8 b - -|f8e7 h6f6 e7d7 f6d6
Ob1DA|1085|mate|8/6pp/5b2/p7/8/3Qk2P/6P1/4qB1K b - -|e3f2 d3f3
nPqHJ|1085|mate|r1b2rk1/pp3ppp/1b4q1/3Pp3/1nB5/1NN1PQP1/PPP4P/2K1R2R w - -|a2a3 g6c2
UNEp7|1086|pin|rnbqr1k1/ppp4p/5bp1/8/3P1Q2/3P4/PPPK2B1/RNB3NR w - -|c2c3 f6g5 d2c2 g5f4
YPeMb|1086|plan|r3r1k1/p1q2pp1/2p4p/3p4/6Q1/2B4P/PPb5/R3R1K1 b - -|c7b6 c3d4 b6d4 g4d4
qoCMI|1086|trade|2r1k2r/1pqbbpp1/p2p1n1p/4p3/2R1PPP1/2N2QB1/PPP4P/1K3B1R b k -|d7g4 c4c7 g4f3 c7c8
thLhm|1086|mates|6k1/pp3ppp/2p5/P6n/1PBP3q/2P2P1P/3Q1PK1/4r3 w - -|d2e1 h5f4 g2f1 h4h3 f1g1 h3g2
zhUC7|1086|mates|r4rk1/pQ3pp1/7p/8/N3P3/1B3Pb1/PPP3Pq/3RRK2 w - -|d1d3 h2h1 f1e2 h1e1
ZQEP9|1087|mates|r4rk1/pppn1qpp/3b4/8/3N2QP/2NP2B1/PPP3PR/R5K1 w - -|g3d6 f7f2 g1h1 f2f1 a1f1 f8f1
gIE3a|1087|lure|6k1/2p2rpp/p2q4/4p3/8/1P2Q2P/P5P1/4R2K w - -|e3e5 f7f1 e1f1 d6e5
mfIzy|1087|lure|r1b2bnr/1p1n1kp1/p1p4p/7Q/3Pq3/4B3/PP3PPP/R3KB1R b KQ -|e4g6 f1c4 f7e8 h5g6
uRVX8|1087|plan|8/p5R1/5N2/2p3p1/2P2p1k/PP1n3P/3r4/K7 b - -|f4f3 g7h7 h4g3 f6e4 g3g2 e4d2
0ZAXf|1088|mates|3r4/p4Qpk/5p2/4q3/3pP3/P4P2/5KP1/3R4 b - -|d4d3 d1h1 e5h2 h1h2
3F3lc|1088|lure|2r3qk/p5rp/4RQ2/6p1/3P2P1/2b4R/P4P1P/6K1 b - -|c8f8 h3h7 g8h7 f6f8
Whn7Q|1088|mate|4r1k1/7p/3pR1p1/6Q1/3B4/2P2n1P/6P1/r6K w - -|d4g1 a1g1
sFXj2|1088|trade|2r5/2q1k3/p3pp2/2bp4/3N4/4QP2/6PP/1BR3K1 b - -|c5d4 c1c7 c8c7 e3d4 c7c1 g1f2
0GBv8|1089|lure|2rr2k1/5p1p/2pq2p1/1p6/p2B2P1/Pb3PNP/1P1Q3K/2R1R3 b - -|d6d4 e1e8 d8e8 d2d4
YgSqm|1089|fork|8/1p1k1p2/3p4/p3p3/6Q1/6R1/5qPK/2r5 b - -|d7e7 g4g5 e7d7 g5c1
a0fuy|1089|plan|6R1/pp1R2pp/5pk1/3p3q/2p2p2/8/P4KPP/8 b - -|c4c3 g8g7 g6h6 g7h7
TFjXe|1090|reveal|r1b2rk1/1pp2ppp/p2p1q2/3Pn3/3Q4/8/PPP2PPP/R1B1RBK1 w - -|e1e3 e5f3 e3f3 f6d4
iSKgg|1091|queen|8/5P2/1p6/p1N5/8/1P1K2k1/P6q/8 b - -|h2h7 c5e4 g3g4 f7f8q
fdqzx|1092|mates|r4rk1/ppp2pB1/4bn2/2b1p3/6N1/P2q3P/1P2NPP1/R1Q1K2R b KQ -|g8g7 c1h6 g7g8 g4f6
8fyEa|1093|mates|r1bqr3/pppp2p1/5p2/2k1P1B1/3nQ3/2bB4/P1P2KPP/1R5R b - -|f6g5 b1b5 d4b5 e4c4 c5b6 c4b5
g58NG|1093|lure|b5k1/4q1p1/3p1n1p/7r/3R3P/2N2PQ1/1P4P1/5B1K w - -|g3d6 h5h4 d4h4 e7d6
KQxrK|1094|trade|r1b4r/pppk2p1/3b1p2/3Bn2p/5B1q/2P2QNP/PP3PP1/R3R1K1 w - -|g3f5 e5f3 d5f3 h4f4
sxBJZ|1095|free|r3kb1r/2q2pp1/p1N1b2p/1p6/3pP3/PPN5/Q1P2PPP/R1B1K2R w KQkq -|c6d4 c7c3 c1d2 c3d4
2rDUR|1096|fork|r1b1r3/1p2kp1p/pq6/8/1n2PN2/5P2/P1R3PP/3QRK2 b - -|b4c2 f4d5 e7f8 d5b6
V0wZz|1096|lure|r3r1k1/pp3ppp/2p5/8/8/1PP2QP1/P1q2P1P/R2R2K1 w - -|f3d3 e8e1 d1e1 c2d3
vuwE4|1098|fork|4k3/2R2pp1/1n2p3/6P1/1r2PK2/5P2/3R4/8 w - -|d2a2 b6d5 f4g3 d5c7
fw37d|1099|fork|8/4k3/4p3/r1nN3p/3q2p1/3nN3/2Q2PPP/1R4K1 b - -|e6d5 e3f5 e7f6 f5d4
kSLSb|1100|skewer|2r5/1p6/p5k1/3pB1p1/3Pn2p/4bB1P/PPb3PK/R7 b - -|g6f5 f3g4 f5g6 g4c8
B0OOM|1101|mates|r1q3k1/1p2p2p/p1npP1pB/2p1n3/2B1P3/2P5/P1P3PP/R4QK1 b - -|e5c4 f1f7 g8h8 f7g7
UwPta|1101|mates|r1bqr1k1/1pp3bp/p3pnp1/4B3/4P3/1P1B1Q2/P1P3PP/RN3RK1 b - -|f6d7 f3f7 g8h8 f7g7
7Pz93|1102|fork|1R6/p4ppk/6P1/3N3p/2Ppp2P/1P3b1r/P4K2/8 b - -|h7g6 d5f4 g6f6 f4h3
VScIz|1103|mates|1rbqkb1r/2N2p1p/2np4/3Np3/4p3/2P5/PP3PPP/R2QK2R b KQk -|e8d7 d1g4 f7f5 g4f5
lXGHf|1103|free|2r3k1/p4p2/Qp4p1/7p/1P6/4q2P/2r2RP1/5RK1 b - -|c2f2 a6c8 g8g7 f1f2
Ej5WB|1104|queen|8/3k4/1p1P2K1/pP4P1/3p4/5P2/6P1/8 w - -|g6h7 d4d3 g5g6 d3d2 g6g7 d2d1q
NXRlU|1104|mate|r1bqkbnr/pp2pppp/8/2pP4/3n4/2N5/PPPPNPPP/R1BQKB1R w KQkq -|g2g3 d4f3
o0EBm|1104|mates|5Q2/pp4Bp/2p2np1/2P2k2/8/5PP1/PP2q1KP/8 w - -|g2h3 e2f1 h3h4 g6g5
ca7dj|1105|fork|8/bp3p2/p4rp1/P3k2p/1N5P/2P3P1/1P1R2K1/8 b - -|a7c5 d2d5 e5e4 d5c5
gRgp3|1105|queen|8/8/8/8/8/pk6/4NK2/8 w - -|e2d4 b3b2 f2e2 a3a2 e2d3 a2a1q
opv5c|1106|mates|5r1k/1p4pp/p2Q4/4pr2/7q/P6P/1PP2PP1/3R1RK1 b - -|f5f2 d6f8 f2f8 f1f8
5dFHB|1107|mate|8/8/5p2/4p3/5k1p/1p3P1b/1B3K2/8 b - -|h3f5 b2c1
8ZuzT|1107|mate|8/3R4/4p3/1N2Pp2/5P2/5kP1/r7/5K2 w - -|d7g7 a2a1
s1bGb|1107|reveal|r3r1k1/p1p3pp/2pbqp2/8/8/2B2Q1P/PPP2PP1/R2R2K1 w - -|f3c6 d6h2 g1h2 e6c6
2t3cy|1108|reveal|r1b1k1nr/pppp1pp1/5q1p/4n3/3bP3/1BN5/PPP2PPP/R1BQ1RK1 w kq -|d1d4 e5f3 g2f3 f6d4
jpL29|1109|mates|r1bqk1nr/1pppppb1/p1n4p/6p1/2BPP3/2P2Q2/PP3PPP/RNB1K1NR b KQkq -|f7f6 f3h5 e8f8 h5f7
oCufP|1110|mates|r4rk1/pp3pbp/3pq1p1/4n3/4P3/1B2RN1b/PP1N1PK1/R1BQ4 w - -|g2g1 e6g4 g1h2 g4g2
Imlmh|1113|fork|8/p5k1/1p6/2pPn1PP/P1P2N2/2P1r1K1/8/5B2 w - -|g3f2 e3f3 f2g2 f3f4
oAFgR|1114|skewer|6k1/6p1/6p1/p2p1p2/1p1P3b/1P2PP2/P6r/R3BK2 w - -|e1h4 h2h1 f1e2 h1a1
64R8e|1116|lure|r1r3k1/2q2ppp/4p3/2N1n3/1Q1R4/2P4P/P4PP1/R5K1 b - -|c7c5 d4d8 c8d8 b4c5
I19eU|1117|fork|r1bq1r2/pp2n1p1/2n1pPk1/2pp2N1/3P2Q1/P1P5/2P2PPP/R1B1K2R b KQ -|g7f6 g5e6 g6f7 e6d8
TQWTU|1117|mates|r3r1k1/1pb2p1p/2p2Bn1/5NN1/p1n1P3/P5P1/1P3P1P/1B3RK1 b - -|c7e5 f5h6 g8f8 g5h7
WkbGX|1117|mates|2r3k1/pb4pp/1p2p1q1/4P3/1P1P4/P1p3P1/2N2Q1P/5RK1 b - -|g6e4 f2f7 g8h8 f7f8 c8f8 f1f8
30tzd|1118|fork|r1b2rk1/1p4p1/p1p1pp1p/8/2PP2q1/5NPn/PPB2PKP/R2Q1R2 w - -|d1d3 h3f4 g2g1 f4d3
8sQFC|1118|mates|3Qn3/5qkp/2N3p1/p1p5/8/P7/1r4PP/4RNK1 w - -|d8e8 f7f2 g1h1 f2g2
VuXgy|1118|pin|3r4/3Pk3/3R4/2P2p2/3K1Pp1/8/8/8 w - -|d4d5 d8d7 d5c4 d7d6
c9LYz|1119|mates|4r1k1/7p/p4Qp1/3P4/8/2P4P/Pr1NqPP1/R1R3K1 w - -|d2f3 e2f2 g1h2 f2g2
kFHqO|1119|reveal|1r3rk1/pppn1ppp/1b6/7b/3NqP2/1Q1BB3/PP1R2PP/5R1K b - -|e4e3 d3h7 g8h7 b3e3
pN0AH|1121|fork|r1b3k1/1p1n1ppp/p1nBpq2/8/2P1P3/1P1B4/P2Q1PPP/1N3RK1 w - -|f2f4 f6d4 f1f2 d4d6
U35Ao|1122|fork|7r/7p/1P3p2/1p1k4/1p4b1/1P1QPp2/5KPr/8 b - -|d5e5 d3d4 e5e6 d4g4
eAwfN|1122|lure|4kb1r/p3pppp/8/3q3P/4r3/2P1BQ2/PP5P/R3K2R w KQk -|a1d1 e4e3 f3e3 d5h1
hIx5Y|1122|lure|r3k2r/1pp2p2/p5p1/3R3p/1P3P1P/P7/2P3P1/2K4R b kq -|a8d8 h1e1 e8f8 d5d8
UVv5k|1123|lure|4r3/ppqb2kp/6p1/3B4/3p4/P2P1Q2/1PPB2Pb/R6K b - -|e8f8 d2h6 g7h6 f3f8
W2K3R|1124|plan|8/8/1p2p3/1pk1K3/5P2/2P5/8/8 b - -|b5b4 c3b4 c5b4 e5e6 b6b5 f4f5
seBX7|1125|mates|rnb2r2/ppp3k1/5q1p/3BR1pQ/8/2NP4/PPP2PPP/R5K1 w - -|a1e1 f6f2 g1h1 f2f1 e1f1 f8f1
1do69|1126|mates|r4rk1/pp5p/2p3p1/3p4/3Pnq2/PRB4Q/3P2PP/1R4K1 w - -|b3b7 f4f2 g1h1 f2f1 b1f1 f8f1
4ObWo|1127|mate|7r/3rn3/1Q2Nbk1/3P1b2/8/1P3Np1/P4nP1/3RR1K1 w - -|d1d2 h8h1
A0tGe|1127|fork|3r1rk1/pp2pp1p/3p1bp1/2p5/P1N1b3/R1PPQ2N/1Pq2PPP/5RK1 w - -|e3e4 d6d5 e4f3 d5c4
vwuqD|1127|fork|r1bq1rk1/p4pp1/1pp2n1p/7Q/1PBP1B2/P7/2P3PP/R4RK1 w - -|h5h4 d8d4 h4f2 d4c4
bfQfJ|1128|plan|6k1/4bp1p/p3q1p1/1p1p4/2nB3Q/1BP4P/PP3PP1/6K1 w - -|h4f4 e6e1 g1h2 e7d6 f4d6 c4d6
W0PhZ|1129|lure|2r3k1/1p5p/p2P1pp1/1q2pb2/N7/P7/1P3PPP/3QR1K1 b - -|f5c2 d6d7 c8d8 d1c2
pL5eS|1129|mate|3r1r1k/QPp3p1/4B2p/8/4N3/3q4/PPK2R2/8 w - -|c2c1 d3d1
Hn58F|1130|reveal|r1bqr1k1/2p2pp1/p1nb1n1p/1p2p3/3PN3/P2QPN2/1PB2PPP/R1B1R1K1 b - -|c8f5 e4f6 d8f6 d3f5 f6f5 c2f5
ek0nw|1130|pin|2k5/1ppbbp2/p1n5/4p3/1P6/P1N1Qr2/2P1B1rP/2K1B2n w - -|e2f3 e7g5 f3g2 g5e3
vkSun|1130|mates|r3k2r/pp6/2p3p1/1P5n/2PQPp2/P4B2/5PP1/1R3RKq w kq -|g1h1 h5g3 h1g1 h8h1
xcWby|1132|lure|r3k2r/pp1b1ppp/1q2p1n1/3pP3/1b6/3B1N2/P2NQPPP/R1B1K2R w KQkq -|e1g1 g6f4 e2d1 f4d3
NUrdZ|1135|reveal|6k1/p4p2/4b3/P2p2p1/6P1/4PPK1/8/RB3r2 b - -|d5d4 b1h7 g8h7 a1f1
fBBaX|1136|lure|r7/2p3kp/1p1p2p1/p2P4/2PnB1q1/3N4/PP1Q4/5R1K w - -|d2f4 g4h3 f4h2 h3f1
nWkxy|1137|trade|3r3k/6p1/7p/2q5/5Q2/5P2/1P1p2P1/3R3K b - -|c5c1 d1c1 d2c1q f4c1
YnevE|1139|pin|1k1r3r/ppq3pp/2pbQ3/4B3/8/P1P4P/5PP1/R3R1K1 b - -|h8e8 e5d6 e8e6 d6c7 b8c7 e1e6
c3OxT|1139|free|4r1k1/p1p1rpbp/1p1p1P2/3Q4/8/P1P1B2q/1PP2P2/1K4R1 b - -|e7e5 g1g7 g8h8 d5f7
q3zru|1139|mates|2Q5/p5k1/2p2p1p/5P2/4P1n1/1P2q3/P3N3/5RK1 w - -|g1h1 e3h3 h1g1 h3h2
ZTuAa|1140|mates|1r6/4Qp2/2kp4/2p1p3/4P3/P3q3/1P3RP1/K7 w - -|f2f7 e3c1 a1a2 c1b2
dEqwj|1142|mates|6r1/3kp3/1pp4R/1p3R2/3P3P/P1P2Kr1/1P6/8 w - -|f3f4 g8g4 f4e5 g3e3
mGwtN|1142|plan|8/8/5P2/8/6p1/3R1kP1/2p2r2/2K5 b - -|f3g2 d3d2 f2d2 c1d2 c2c1q d2c1
1KkGw|1143|fork|3k4/p1b4R/8/2P1p3/4N3/1P3K2/P7/5r2 w - -|f3g4 f1f4 g4g5 f4e4
fbEm3|1143|mates|5rk1/2p2p2/1r4p1/p5Pb/3QP3/1P1P4/2PBqK1R/2R5 w - -|f2g3 e2f3 g3h4 f3g4
Ii4KF|1144|fork|5k2/pp6/7p/4p3/1P1p1q2/3P4/1BPn2R1/4K1R1 w - -|g2d2 f4e3 d2e2 e3g1
Iwlc4|1144|mates|8/4kp2/1R4pp/8/5PPK/2r4P/8/8 w - -|f4f5 g6g5 h4h5 c3h3
Qs5T4|1144|plan|1r3rk1/7p/p4p2/3p3q/8/1P4pn/P1PQ3N/R2R2NK w - -|d2g2 h3f2 g2f2 g3f2
SdFZR|1144|skewer|7Q/4k3/8/8/4K3/8/4q3/8 w - -|e4d4 e2b2 d4d3 b2h8
baPwY|1145|mates|r7/1r4pp/kbb1pp2/8/3B1P2/1R4PK/P6P/1R6 b - -|b6d4 b3a3 c6a4 a3a4
HHlAV|1146|fork|1kn5/pp2q3/3p2p1/NQp1p2p/4P3/1P1P4/P1P5/2K5 b - -|h5h4 a5c6 b8c7 c6e7
XqbmW|1146|reveal|r4rk1/3b1pp1/P1pq4/4b1Bp/6n1/1NPB4/1P2Q1P1/3R1R1K b - -|a8e8 d3h7 g8h7 d1d6
ck3Vj|1146|queen|3q3k/p2P1Qbp/1p4p1/2r1r3/8/5p2/PP4PP/3R1RK1 b - -|e5e7 f7e7 d8e7 d7d8q
dzsY3|1146|lure|5rk1/p5pp/8/8/3p1p1q/3P1B1P/PrPQ1K2/R5R1 w - -|f2g2 h4g3 g2f1 g3f3
tle93|1146|plan|8/2Q5/6p1/4p1k1/p2qP2p/P1N5/1P2Brr1/2K1R3 b - -|g2g3 c7e7 g5h6 e7h4
xc2QQ|1147|plan|6k1/pp5p/2p2rp1/2b2BB1/4P3/2P5/PP4K1/R4n2 b - -|f6f8 f5e6 g8g7 a1f1 f8f1 g2f1
zKD1Y|1147|reveal|r1b1qbnr/pp1k2pp/2B1ppN1/2pp3Q/3P4/4P3/PPP2PPP/RNB1K2R b KQ -|d7c6 g6e5 c6c7 h5e8
zhJFK|1147|free|2bb4/5qkp/2p3p1/1pP2rP1/1P1Q1P2/3P2K1/7P/4R3 b - -|g7g8 d4d8 f7f8 e1e8 f5f4 e8f8
c0rJR|1148|reveal|r2q2nr/ppp2kpp/2np4/8/1b1PP1b1/2N2N1P/PP3PP1/R1BQK2R b KQ -|g4h5 f3g5 f7e7 d1h5
KyUnN|1149|plan|2kr2nr/p3b1q1/Pp1p4/1PpPp1p1/2N4p/3P4/2P2BPP/R2Q1K1R w - -|c4b6 a7b6 a6a7 c8b7
Q46VT|1149|queen|8/p7/1p2kpbP/8/1PR3P1/P3p3/3p2P1/5K2 w - -|f1e2 g6d3 e2d3 d2d1q
2fCSw|1151|trade|4r1k1/ppqb1pbp/6p1/3p4/3N1n2/1PP2P2/P1BQ2PP/R4NK1 b - -|e8e2 d4e2 f4e2 d2e2
Bmtiw|1151|mate|r2qkb1r/ppp1np2/3p3p/3N3p/4P2Q/3B1P2/PPP3PP/R4RK1 b kq -|c7c6 d5f6
dVx4S|1152|fork|3R4/8/p7/1p2k2p/2p5/P1P2p2/3N3r/2K5 b - -|f3f2 d2f3 e5e4 f3h2
mQOqw|1153|queen|1Q6/2K3p1/6k1/4p3/4P3/5r2/7p/8 w - -|b8e8 f3f7 c7d6 h2h1q
yhSv9|1153|trade|2r1r1k1/1p1n1pbp/3p2p1/1q3b2/p1PB4/P7/1P2BPPP/2QRR1K1 w - -|c4b5 c8c1 d1c1 g7d4
2CFfN|1154|mates|6k1/pp1r2p1/P1p1p2p/4Pp1b/5P2/R3K1P1/1PP2RBP/3r4 w - -|a6b7 d1e1 f2e2 e1e2
9w58d|1154|pin|r1b1kb1r/p1pq1ppp/1p2pn2/8/2B5/P1N2Q2/1PPP1PPP/R1B1K2R b KQkq -|a8b8 c4b5 c8b7 b5d7
dcA0Y|1154|fork|r5k1/4qrp1/7p/4Pp2/p3pP2/4R2N/QPP4P/2K5 b - -|e7d7 e5e6 d7b5 e6f7
pCjpN|1155|pin|4r3/p5k1/1p2r2p/8/3P4/4B3/PP6/5QK1 w - -|e3f4 e6e1 f4d2 e1f1
qTpkY|1155|skewer|7r/8/2bBpk1p/2P5/5Pp1/1B4KP/2P5/8 b - f3|g4h3 d6e5 f6f5 e5h8 h3h2 g3h2
GXC8Y|1156|mates|2r3r1/pp3p1k/2p1pB1p/6P1/5PK1/2Pq4/PP6/R6R b - -|h6h5 h1h5 h7g6 h5h6
y43hc|1156|pin|r2b1rk1/1p3p1p/3p2p1/p1p4q/2BPPQ2/2P2P2/PP3P2/2KR2R1 w - -|g1h1 d8g5 h1h5 g5f4 c1c2 g6h5
NIXdL|1157|plan|8/6pk/3q2rp/8/8/4B1b1/P1Q2P2/2R3K1 w - -|f2g3 d6g3 g1f1 g3e3
aA1j8|1157|trade|8/4q1k1/p2b3r/P1pP3B/1p1rp3/1P3QP1/R4P1P/5RK1 w - -|a2e2 e4f3 e2e7 d6e7
vD8AT|1157|mates|8/2R4p/6pk/1p3P2/1B1P4/P7/1P2pq1P/2R4K w - -|c7e7 f2f1 c1f1 e2f1q
WKwNJ|1158|fork|1kr3r1/1n3p2/1Qpp1qp1/1p2p3/pP2P3/P1PP2P1/3K1P1P/3B1R1R w - -|d1g4 f6g5 f2f4 g5g4
dXN7n|1158|reveal|1r2n3/2q2pkp/3p2p1/p2Pp3/R1p1P3/1rP1NQRP/5PP1/6K1 b - -|b3c3 e3f5 g7f8 f3c3
ei5A1|1158|plan|r1b5/pp1p1p1Q/2k1p3/2q3B1/BnN1P2P/8/P1P2Pr1/4K2R b K -|c6c7 g5f4 e6e5 f4e5 c5e5 c4e5
1xLxX|1159|mates|1r1k4/p4ppp/2pB2q1/2P5/8/7Q/PP3PPP/4n1K1 w - -|d6b8 e1f3 h3f3 g6b1 f3d1 b1d1
8F3wu|1160|mates|4R3/1p4bk/3pP1n1/4p1q1/4Pp2/1Q1N1P1p/1P2B1rB/6RK w - -|e6e7 g2g1 h2g1 g5g2
OtQWN|1160|fork|r1b1r1k1/1p3pp1/1q5p/p2p3n/P2Pp3/1B2Q2P/1PP1NPPK/R4R2 w - -|b3d5 b6d6 h2g1 d6d5
YYdwZ|1161|skewer|3q4/6k1/p2P4/3B3p/5BpP/P2P2P1/5P1K/2r5 b - -|g7f6 f4g5 f6e5 g5d8
etbyI|1161|skewer|8/pp5Q/5kp1/4q3/8/6P1/PP3P1K/8 b - -|e5b2 h7h8 f6e6 h8b2
O3tNe|1162|plan|5q1k/pp2r1pp/2nbB3/3p2N1/3p1BQ1/P1P3PP/1P4K1/R3r3 b - -|e7e6 g5e6 e1e6 g4e6
27pFL|1163|reveal|2r3k1/p1r2ppp/2p1nq2/4N3/1PQ2P2/6P1/P1P3KP/3RR3 w - -|d1d6 e6f4 g3f4 f6d6
GEY00|1163|mate|8/8/8/6Rp/6P1/5k2/r6P/5K2 w - -|g5h5 a2a1
1WQA3|1164|mate|3r2k1/6pp/1p3R2/3pN3/1b1PpPQ1/8/P5PP/1q4K1 w - -|g1f2 b1e1
WSU3w|1164|plan|r4b1r/1k2q1pp/p1b5/B2p4/P2Q1p2/8/1P4PP/2R2RK1 b - -|e7e3 d4e3 f4e3 f1f7
30axW|1165|fork|6k1/1q3rp1/p2pN3/2pPp3/6Q1/4P2P/PPB3K1/8 w - -|g4h5 b7d5 g2g3 d5e6 c2h7 g8f8
cwHTs|1166|free|6k1/7p/2qp2p1/BN2pp2/1p6/1P6/P4QK1/8 w - -|g2f1 c6b5 f2e2 b5a5
jXpmp|1168|plan|8/8/P7/1P6/1K6/3R2p1/5k2/r7 w - -|d3a3 a1a3 b4a3 g3g2
FXSkQ|1169|mates|2r3k1/6pp/p2qp3/1p2Np1Q/3P4/2P1R3/b4PPP/6K1 b - -|d6a3 h5f7 g8h8 e5g6 h7g6 e3h3
tXp7l|1169|skewer|8/6r1/p4k2/2R5/5N2/r1P2Kp1/6P1/8 b - -|f6e7 c5c7 e7d6 c7g7
d3api|1170|pin|8/N7/1p1b1k2/3n2p1/1p1P2P1/3K4/8/3B4 b - -|f6e6 d1b3 e6d7 b3d5
cq62M|1171|trade|R7/8/2B4P/1Pk2p2/5P1K/1r6/p1n5/8 b - -|a2a1q a8a1 c2a1 h6h7
oHvsM|1171|mates|4rr1k/1p2qp2/p1p2pPp/3p1Q2/PbnP2P1/2NBP3/2P1KPR1/1R6 b - -|c4e3 g6g7 h8g7 f5h7
unbnB|1171|trade|8/5PK1/1p1bB3/2p5/2P4P/p7/1k6/2N5 w - -|f7f8q d6f8 g7f8 b2c1
fNXEf|1172|reveal|5b1r/1Qpk1ppp/2r1pn2/8/3PqB2/2P3PP/PP2NP2/2KR2R1 w - -|g1e1 c6c3 e2c3 e4b7
3ukvt|1173|pin|8/6k1/3p4/4qBPp/2p5/6R1/PP4RK/8 w - -|f5b1 h5h4 h2h3 h4g3
bMyHa|1173|lure|8/6pp/8/5p2/4KP1P/4R1P1/3k2r1/8 w - -|e4f3 g2g3 f3g3 d2e3
TOvYM|1174|lure|4r2k/1pp3pp/8/4P3/1P1b1B2/5K1P/5P2/5R2 b - -|d4e5 f1e1 e8f8 e1e5
pkVmy|1174|plan|6k1/4pp1p/1pP2bp1/rP2Nq2/4R3/7P/1Q3PP1/6K1 w - -|b2e2 a5a1 g1h2 f6e5
H59KB|1175|fork|r1bqk1nr/ppp3bp/2np2p1/4pp2/3P1P2/2PBPN2/PP4PP/RNBQK2R w KQkq -|e1g1 e5e4 d3e2 e4f3
vhsA3|1175|pin|r1b5/8/2P3k1/2R5/2p1p3/2P1P3/p3KPP1/R7 w - -|c5c4 c8a6 e2d2 a6c4
PAqTO|1177|queen|8/P7/r6p/1R1k1pp1/4p3/2K3PP/6P1/8 b - -|d5e6 b5b6 a6b6 a7a8q
TjyWC|1177|plan|5k2/5pp1/1pp4p/3bN3/1P3P2/2P3P1/4K2P/8 b - -|f7f6 e5d7 f8f7 d7b6
Nh6Mn|1178|lure|3r4/2p2k2/1p1r3p/p3p3/P3P3/2PR2R1/2P1K2P/8 b - -|d8g8 d3f3 f7e7 g3g8
T58HB|1178|lure|8/8/8/5k1p/3PR2P/3rp1K1/6P1/8 w - -|g3f3 e3e2 f3f2 f5e4
47Irw|1179|pin|2Q5/1p3rbk/p2p1n2/3Pp2P/q4p1n/8/4B1PP/4NR1K b - -|a4e4 e2d3 h7h6 d3e4
tECsp|1179|free|8/1nk5/5PK1/1p1Q4/p7/P2P4/8/8 w - -|d5d6 b7d6 f6f7 d6f7
mVCI6|1180|mate|5nk1/5ppp/4p3/1Q1pP3/2pP1P2/6Pb/4q2P/1R2N1K1 w - -|b5b2 e2f1
yq3uS|1180|plan|8/8/2k5/2P5/p1K1pp2/P5b1/6P1/6B1 w - -|c4d4 e4e3 g1e3 f4e3
FpDMp|1181|mates|r1bq3k/pp4pp/7r/2bB4/4Qp2/1P3P2/PB4PP/4RRK1 w - -|g1h1 h6h2 h1h2 d8h4
taB5k|1181|trade|3r1rk1/pp4p1/2p1Q1Nb/2q1p2P/4np2/8/PPP2PPK/R4R2 b - -|g8h7 g6f8 c5f8 e6g6 h7g8 g6e4
xNR7T|1181|pin|8/2p5/p4k1p/3R1p2/PP6/2rB1KP1/1b5P/8 w - -|d5f5 f6e6 f3e2 c3d3
uJJmS|1183|lure|r3r3/3n1ppp/1k2b3/P7/8/2P2P2/4BPPP/R4RK1 b - -|a8a5 f1b1 b6c7 a1a5
6oxxr|1185|reveal|5r2/5p1k/5Ppb/p7/1p1qB1Q1/P1p3P1/7P/5R1K b - -|c3c2 e4g6 f7g6 g4d4
ohP0B|1186|plan|r1b3k1/p3qpbp/1p2p1p1/1Q6/P7/1B3N1P/2P2PP1/3R2K1 b - -|e7c7 b5e8 g7f8 d1d8 c7d8 e8d8
KJY2K|1187|mate|2r2r1k/1bR2p2/p3p1Rp/1p1qP3/3P2Q1/4P3/PP4PP/1B4K1 b - -|c8c7 g6h6
XHm1C|1187|pin|3Rr1k1/1p2P1pp/2p1K1n1/p7/P7/1P6/6P1/8 b - -|g6f4 e6d7 g8f7 d8e8
b2gv0|1187|plan|8/1p5p/1b6/3k1p2/PP2p1p1/6P1/4KP1P/3N4 w - -|d1e3 b6e3 e2e3 d5c4
hpToT|1187|trade|r4r1k/1pp3p1/1pb4p/4ppqR/2B1P3/P4QP1/1PP2PK1/R7 b - -|c6e4 h5g5 e4f3 g2f3
MLSDk|1188|pin|r3kb1r/p4ppp/2p1p3/q3Pb2/8/2n2N1P/PP1Q1PP1/R1B1K2R w KQkq -|d2c3 f8b4 e1g1 b4c3
ONIYV|1188|fork|r2qnrk1/1B1nbppp/p1p5/4P3/5B2/2N5/PPP3PP/R1Q2RK1 w - -|b7c6 d8b6 g1h1 b6c6
fCNdl|1188|plan|2k2b1r/ppp3p1/5p2/8/1PPp1B2/5qPp/P1Q4P/R5K1 b - -|f8b4 c2f5 c8d8 f4c7 d8c7 f5f3
yoQ5o|1188|pin|r3kb1r/pppq3p/5R1p/4p3/2B1P3/2NP2QP/PP4P1/n2K4 b kq -|e8c8 c4e6 c8b8 e6d7
kyg9i|1189|pin|8/8/8/7p/k2N1BpP/r2R2P1/1p6/4K3 w - -|d3d1 a3a1 e1e2 a1d1 e2d1 b2b1q
nRhKx|1189|lure|8/p2b2pp/2r1kp2/3Rp3/2p1PP2/2B1K1P1/PP5P/8 b - -|c6d6 f4f5 e6f7 d5d6
3uCXn|1190|mates|5r2/5r2/5p1P/pB3R2/4P1k1/8/PP5K/8 b - -|f7h7 b5e2 g4h4 f5h5
8N5H6|1190|lure|r2q1r2/pp1b1pp1/4p1k1/3nn1N1/3Q4/6P1/PP5P/RNB2R1K b - -|f7f6 d4e4 f6f5 e4e5
P5lui|1190|plan|2krr3/bpp3p1/p3q2p/4P3/1P3B1P/5N2/P3QRP1/3R3K b - -|a7f2 d1d8 e8d8 e2f2
bjayg|1191|skewer|5R2/8/4B1k1/8/P7/8/1p4p1/1Kb5 b - -|g2g1q f8g8 g6f6 g8g1
v971l|1191|reveal|6k1/6pp/4p3/1p1p2bb/1PpP4/2P1PrP1/1B1Q2KP/8 w - -|d2e2 f3g3 g2g3 h5e2
F4yG7|1194|reveal|3Q1b1r/pkp2ppp/8/4P3/5Pb1/2N5/P1qB2PP/4K2R w K -|e1g1 f8c5 g1h1 h8d8
Vx5NT|1194|reveal|3r2k1/1p2bppp/p1b1pn2/8/1nPNP3/2N1B2P/5PP1/RB4K1 b - -|e7c5 d4c6 b4c6 e3c5
1CdoL|1196|trade|8/8/3P4/1p2R3/1P3p1p/2Pk3P/4p1PK/2r5 b - -|e2e1q e5e1 c1e1 d6d7 d3c2 d7d8q
JCHqE|1196|trade|1b3rk1/1p1q2pp/4p3/1N1pnp2/5B2/3r3P/4QPP1/1R2R1K1 b - -|e5f3 g2f3 b8f4 e2d3
liW8a|1196|plan|6k1/5pp1/pp2b2p/n1q1p3/2P1B3/3QPP2/P5PP/1N5K b - -|a5c4 d3d8 c5f8 e4h7 g8h7 d8f8
olCGh|1196|fork|3r2k1/2p2p2/6pp/pR1Pq3/8/3Q3P/P4PP1/6K1 w - -|b5a5 e5e1 g1h2 e1a5
uYuSk|1196|queen|8/8/RP3pk1/P4p2/3K4/6Pp/7r/8 w - -|a6a7 h2d2 d4c3 h3h2 c3d2 h2h1q
kSYQu|1197|queen|8/8/1p4k1/pP6/P5PP/3R4/2rp1PK1/8 w - -|g2g3 c2c3 d3c3 d2d1q
CgsRB|1199|mates|1rr1k3/5p2/3pq3/p3b1QP/P5P1/1P6/K1BR1P2/4R3 w - -|f2f4 c8c2 d2c2 e6b3
QdbMY|1200|fork|8/2p5/p6p/1p1rk1p1/4p1P1/P3R2P/3NK3/8 b - -|d5d4 d2f3 e5d5 f3d4
XbjEN|1200|free|3r2k1/5pp1/2p2n1p/8/1qpr4/6PQ/PPP1BP1P/3RR1K1 w - -|d1d4 b4e1 h3f1 e1f1 g1f1 d8d4
ThvyD|1202|mates|5rk1/7p/p5p1/1p1pR3/3N4/P2B2Pb/P4r1P/4R1K1 w - -|e5e2 f2f1 e1f1 f8f1
Cr5Az|1204|trade|r5k1/2q2rp1/5b2/p1p1B3/PpB5/1Q3P2/1PP5/2K4R b - -|f6e5 c4f7 c7f7 h1h8 g8h8 b3f7
q17MW|1205|plan|1r3rk1/1p2p3/p3P1p1/Pqp1p1N1/8/6K1/1P3PP1/R6Q b - -|b5b3 f2f3 g8g7 h1h7
zeYHq|1205|pin|8/Q4pkp/3p4/4p3/P6P/8/1r2q1bK/6R1 b - -|e2f2 a7f2 b2f2 g1g2 g7h6 g2f2
clURm|1206|pin|4k3/p5pp/8/1p6/2bb4/5PK1/1P4PP/4R3 b - -|e8d7 e1d1 d7c6 d1d4
p6Q7k|1207|reveal|r1b1kb1r/1p1n1ppp/p3p3/3pP3/P2q1P2/2NB4/1P4PP/R1BQK2R b KQkq -|d7c5 d3b5 a6b5 d1d4
Fa5vs|1209|mate|3bR2R/p2r1k1p/1p1P2p1/8/7r/5p2/PB5P/7K b - -|d7d6 h8f8
J1ssr|1209|plan|1r5k/p2R1Qpp/5b2/2B5/8/6P1/4qP1P/6K1 w - -|d7b7 e2e1 g1g2 e1e4
de7Pm|1209|queen|8/5k2/5p2/8/5KPP/1pr5/4R3/8 w - -|e2e4 b3b2 e4b4 c3c4 b4c4 b2b1q
4jDlS|1210|fork|8/6pp/2r2p2/p1P3n1/1P1k4/2R1N1P1/P6P/2K5 w - -|c1d2 g5e4 d2c2 e4c3
GUUSe|1210|fork|r3k1nr/ppp1q1p1/2npb2p/1Q2p3/4P2P/2N2N2/PPP2PP1/R3KB1R b KQkq -|a7a6 b5b7 a8a7 b7c6
Lgged|1210|free|r4r1k/3q2pp/2b2n2/R7/pQ6/3p1N1P/1P1B2P1/R5K1 b - -|a8a5 b4f8 f6g8 d2a5
OuCco|1210|fork|3r4/1p6/8/4N3/pB2K2k/5P2/8/8 b - -|b7b5 b4e7 h4h5 e7d8
40WxF|1212|plan|r5k1/r4ppp/4p3/P1qPQ3/Rp6/1Pp1P2P/2R2PP1/6K1 w - -|a5a6 a7a6 a4a6 a8a6 e5b8 c5f8
EfqQX|1212|fork|5rk1/1p3pp1/p1p1p3/7r/7n/P1B1P1P1/1P4P1/3R1RK1 b - -|h4f5 g3g4 f5e3 g4h5 e3d1 f1d1
Eju3V|1212|mates|8/kp6/p7/3p3p/2q3r1/4Q3/PPP5/1K3R2 b - -|a7a8 f1f8 c4c8 f8c8
IhZtj|1215|mates|r5k1/1pp2ppp/1b6/p2br3/P6q/2P5/1P1NQPPP/R1B1R1K1 w - -|e2e5 h4f2 g1h1 d5g2
6fHqj|1216|reveal|3n3r/ppp1k2p/4nR2/4B3/4P3/5P2/PPP2P1P/2K5 b - -|d8c6 f6e6 e7e6 e5h8
aL1od|1216|mates|r4r1k/ppp1n1pp/4R3/8/1P6/PQ6/3q1PPP/4R1K1 w - -|e6e7 d2f2 g1h1 f2f1 e1f1 f8f1
IQTwR|1217|free|r5k1/p1p3p1/1pn1b2p/4p1q1/Q1P1B3/B3n1P1/PP2N2P/1K1R4 b - -|e3d1 a4c6 a8d8 c6e6
pIqqx|1217|lure|5k2/4rp2/8/2P2R2/2r5/P7/8/1K3R2 w - -|f1c1 e7b7 b1a2 c4c1
YNDuQ|1218|lure|5R2/8/1p1r2p1/p1p1k1P1/2P5/1P1PK3/8/8 w - -|f8f4 d6d3 e3d3 e5f4
xZZWP|1218|mates|r3r3/5pk1/p2p3R/1pp2P2/6B1/6K1/PPb3P1/7R b - -|e8h8 f5f6 g7g8 h6h8
BoR9g|1219|reveal|rnb2rk1/pp1p1ppp/2p1P3/8/1bPq4/2NB3P/PP4PK/R1BQ1R2 b - -|d7e6 d3h7 g8h7 d1d4
FpCLL|1219|queen|4k3/6R1/6P1/2P4K/r7/p6P/8/8 w - -|g7f7 a3a2 f7f1 a2a1q f1a1 a4a1
XHoKG|1219|free|r1bqr1k1/ppp2pbp/3p1npB/4n3/4P2P/2N2P2/PPPQ2P1/2KR1BNR b - -|e5c4 f1c4 g7h6 d2h6
ZHbro|1219|trade|2r2rk1/pp3pp1/2nbpnp1/q2p4/3P4/1PP1B3/P1QNBPPP/2R2RK1 b - -|c6b4 c3b4 c8c2 b4a5
8sJZ8|1220|trade|r5k1/p1P1R3/1p1p2p1/3P1q2/1P6/P6p/6B1/2R4K w - -|c7c8q a8c8 c1c8 f5c8
oj6cw|1221|fork|rn2k2r/ppq2ppp/2pbbp2/8/3P4/3B1N2/PPP1QPPP/R1B1K2R w KQkq -|d3f5 c7a5 f3d2 a5f5
5u780|1222|pin|2r2r2/pp4pk/1q2p1p1/3pP1n1/PP1N1p2/R1P2P2/6PP/1Q3RK1 w - -|h2h4 c8c3 a3c3 b6d4
2qu0q|1223|fork|3rq1k1/1p4p1/p3b2p/P3Pp2/3P4/1Q3NP1/5P1P/2R3K1 w - -|b3b7 e6d5 b7b1 d5f3
9tab3|1223|lure|3r3r/pp6/2b1k3/8/1P2p1pP/8/P1B2PP1/3RR1K1 w - -|c2e4 d8d1 e1d1 c6e4
BsDjX|1223|lure|8/4kp2/2p1p2p/Pq6/1P1PQ3/2P1P2P/4KPr1/4R3 w - -|e4d3 g2f2 e2f2 b5d3
wJFHj|1223|trade|1r4k1/pB3ppp/4rb2/4p3/3q4/3P2P1/PPQ1PP1P/2R2RK1 w - -|c2c8 b8c8 c1c8 f6d8
SC2nG|1224|skewer|1B4k1/R4pbp/4p3/1N1n1p2/2QP4/4PP2/4K1q1/8 w - -|e2d3 g2f1 d3d2 f1c4
Y9btA|1224|mates|r7/7p/p3R3/1p2p2k/5b1P/5P1K/2B3P1/8 b - -|a8g8 g2g4 g8g4 f3g4
4RMmU|1225|pin|6rk/p1p2p1p/3p2r1/1pb1p3/4P3/1P4N1/1P3PPP/2Q3KR w - -|h2h3 g6g3 g1f1 g3g2
Vmyib|1225|fork|5R2/1p1b2pk/5P2/1p4P1/1Kp5/8/8/8 b - -|g7f6 f8f7 h7g6 f7d7
7JQOp|1227|mates|7k/pbp1q1p1/1p1p2Q1/n4B1P/2PPP3/P1N5/1Pr4r/2KR2R1 w - -|c1b1 c2b2 b1a1 a5b3
jXwfJ|1227|plan|8/pp3Rbk/6r1/3P3q/P4Q2/BP3BP1/5P1n/6K1 b - -|h2f3 f4f3 h5f3 f7f3
QQl2y|1229|mates|8/1p1bkn2/p4RK1/3p2p1/3Bp1P1/1P6/P7/8 b - -|f7d8 d4c5 e7e8 f6f8
uBFEo|1229|plan|r2qk2r/pbp1bppp/1p1p4/2n1pP2/4P1n1/2NP1N2/PPPBQ1PP/R3KB1R w KQkq -|h2h3 e7h4 g2g3 h4g3 e1d1 g4f2 d1c1 f2h1
yRrvb|1229|fork|r2q1k2/p4rp1/1p2p2p/2ppPp1P/P2P4/1PP1Q1R1/5PP1/2R2K2 w - -|d4c5 f5f4 e3f3 f4g3
W77UK|1230|lure|4r3/4r1kp/p3p1p1/4q3/2p5/2N2Q2/PPB5/1K5R b - -|e7f7 h1h7 g7h7 f3f7
hd8K8|1230|queen|5rk1/Q2pb1pp/1Pq1pp2/8/1p1B4/8/5PPP/4R1K1 b - -|f8a8 b6b7 a8a7 b7b8q
ZGkda|1231|reveal|6k1/p5pp/8/R3p1r1/8/8/PP3PKP/8 w - -|g2f3 e5e4 f3e3 g5a5
z7qva|1231|mates|r4rk1/pp2bppp/2p1p3/q7/2nPNB2/2PQ4/PPB2PPP/R5K1 b - -|c4b2 e4f6 g7f6 d3h7
RG1zm|1232|pin|r3kb1r/pp3ppp/2p2n2/q3N3/P1Q5/4P3/1P3PPP/RNB1K2R w KQkq -|c4c3 f8b4 c1d2 b4c3
hMquH|1232|skewer|6r1/3B4/R3p3/2k1b3/1p5P/1R5K/2p3P1/8 b - -|c2c1q a6c6 c5d5 c6c1
NCc4A|1233|trade|r2q1rk1/ppp1bppp/3p1P2/8/3P2b1/2N2N2/PP3PPP/R1B1Q1K1 b - -|g4f3 f6e7 d8e7 e1e7
2V6Sz|1234|reveal|r1b2rk1/ppp2ppp/3p4/4P3/3q1P2/2NBn3/PPPQ2PP/R4R1K b - -|e3f1 d3h7 g8h7 d2d4
yE8pC|1234|mates|r3r1k1/pp3pp1/1q2b3/6Np/2Bn4/3Q4/PP3PP1/R3R1K1 b - -|e6c4 d3h7 g8f8 h7h8
33bNW|1236|lure|r5k1/ppp1q1b1/1n1p2RQ/4p3/2Pr4/2N5/PP3PPP/4R1K1 b - -|d4h4 g6g7 e7g7 h6h4
UrUML|1236|mates|r7/p6p/1qpQ3n/5k2/4pP2/8/PPP3PP/R3KR2 w Q -|d6h6 b6e3 e1d1 a8d8 h6d6 d8d6
j08f1|1236|lure|3r4/1p3pk1/pb4p1/6P1/6b1/1P3N2/P1P1N1B1/5RK1 w - -|f1f2 d8d1 g1h2 b6f2
TLkcc|1237|fork|3q2k1/5pp1/2N2n1p/1p1r4/8/8/1P2Q1PP/R6K b - -|d8d6 c6e7 g8h7 e7d5
dyJw1|1237|pin|3k4/1b6/5p2/2n4B/4P3/1p2NPPP/4K3/8 w - -|e3c4 b7a6 e2d2 a6c4
e5NNW|1237|reveal|8/1Q2kpr1/7p/8/4P1b1/8/PPP3q1/2K5 b - -|e7f6 e4e5 f6e5 b7g2
9vaDs|1238|plan|8/1P5p/6p1/R3k1P1/4p1K1/Pr6/8/8 b - -|e5d4 a5a4 d4d3 a4b4 b3b4 a3b4
Aeahr|1239|plan|2k3r1/3R4/1p4q1/2b2R2/Q3Ppp1/2P2P2/PP4KP/8 w - -|f5c5 b6c5 d7c7 c8c7
avv1k|1239|lure|8/4k2p/2R2np1/1p6/5r1P/1B6/PP6/1K6 b - -|f4h4 c6e6 e7f8 e6f6
fEsCB|1239|mates|4rr1k/p1R3p1/5qp1/8/4Q3/8/5PPP/5RK1 w - -|e4a4 f6f2 f1f2 e8e1 f2f1 e1f1
sXkbw|1239|reveal|r1bqk2r/pp3ppp/3bp3/8/2BpP3/8/PPP2PPP/R1BQR1K1 w kq -|d1d4 d6h2 g1h2 d8d4
MJ1jM|1241|mate|k5n1/p2R1pp1/1pp5/6q1/2P1P3/Q4P2/PP2KP2/6r1 b - -|g5a5 a3f8
wbC4k|1241|lure|2k5/1pp1n3/2n2q2/1QN1pp2/1PPp2p1/3P4/1B2P3/1K6 b - -|c6d8 b5d7 c8b8 d7d8
2G1Ru|1243|lure|7r/2k3pp/p1p2p1n/2B5/3Pp3/1RP1P3/5PPP/6K1 b - -|h8b8 c5d6 c7d6 b3b8
n6R8g|1243|pin|1R2B3/p1r1kpp1/2P1b3/2K5/8/8/8/8 b - -|g7g5 b8b7 e7e8 b7c7
tK7LC|1243|reveal|r5k1/1b4pp/4p1q1/2p1n3/1n2p3/1PN1Q3/PB2B1PP/5RK1 b - -|b4d5 c3d5 b7d5 b2e5
7gO2B|1244|mate|r2qk2r/ppp2ppp/2np4/2bN2B1/2P1n1b1/5N2/PP2PPPP/R2QKB1R w KQkq -|g5d8 c5f2
PyqZY|1244|pin|r2q1rk1/pp3ppp/3b1n2/4NP2/3p1R2/2N5/PPP1Q1PP/R1B3K1 w - -|f4d4 d6c5 e5f3 c5d4 f3d4 d8d4
QpvWs|1244|skewer|3r4/p3kp2/1p2b1p1/2p1B3/2P3P1/1P6/P7/2K2R2 b - -|e6g4 e5f6 e7d7 f6d8 d7d8 f1f7
0l4ZG|1245|skewer|r5k1/p1P1R2p/8/6p1/2N2R2/1P4Pb/P4K1P/2r5 w - -|f4f7 c1f1 f2e3 f1f7
LEB5W|1245|pin|5bk1/B3p2p/2Q3p1/4Pp2/5P2/1q6/6PP/3r1R1K w - -|c6f3 b3f3 g2f3 d1f1
8UnOe|1246|fork|r1b1k2r/ppppqppp/8/4n3/5B2/7P/PP1bQNP1/R3KB1R w KQkq -|e2d2 e5f3 e1d1 f3d2
LUmx7|1247|mate|3r2k1/RQ4R1/6p1/2p2r2/1pqb1P1P/6P1/2P3K1/8 b - -|g8f8 b7e7
3GvBk|1248|reveal|2kr1b1r/ppp2ppp/5n2/3PN3/2P3b1/1QNnB3/P4PPP/q2B1RK1 b - -|d3e5 d1g4 f6g4 f1a1
rFwrx|1248|mates|r4rk1/pb4pp/1p3q2/8/8/3B4/PP2Q1PP/R2R2K1 w - -|e2h5 f6f2 g1h1 b7g2
V3rGY|1249|mate|2Q2r2/3R4/4np1k/1p3Pp1/p3qbPp/2Q4P/5P2/6K1 b - -|f8c8 c3f6
0yti1|1250|plan|3qr1k1/1p2b1p1/4Qnpp/nP1p4/3P3B/2r5/3N1PPP/R3R1K1 b - -|g8h7 h4f6 e7f6 e6e8 d8e8 e1e8
SAxxA|1250|plan|8/3k4/2p4p/2K1pP2/2P5/7P/8/8 b - -|e5e4 c5d4 e4e3 d4e3
yN5Hk|1250|plan|r7/pb2kp1B/2p1p3/qp2P3/2p5/8/P4PPP/R2Q1K2 b - -|a5c3 d1d6 e7e8 a1d1
6wE2M|1251|trade|r7/pp1r2kP/3R1pp1/2p1p1p1/2P2nq1/2B5/PPQ2P2/1K5R w - -|h7h8q a8h8 d6d7 g4d7 h1h8 g7h8
HlEPd|1251|mates|8/2N3kp/6p1/R5K1/6P1/5r2/8/8 w - -|a5a7 h7h6 g5h4 g6g5 h4h5 f3h3
KyxbC|1252|pin|1r2r3/1p2kp1Q/p7/n3P3/3P1bp1/2PB2q1/PR4P1/4NR1K w - -|b2f2 e8h8 f2f4 h8h7
Z4Lwv|1252|mates|3Q4/3p1kp1/2b2n2/1p2pN2/4P1P1/2RP1PK1/3q4/r7 b - -|d2c3 d8e7 f7g8 e7g7
vFPBo|1253|fork|3r1rk1/pp3ppp/n5q1/2p1PN2/8/8/PP3BPP/R2QR1K1 b - -|d8d1 f5e7 g8h8 e7g6
aPYPe|1254|skewer|5rk1/pp2ppb1/3p2p1/7P/6Q1/4BN2/q1P5/2K4R w - -|h5g6 a2a1 c1d2 a1h1
d3CfM|1254|lure|r1bqk1nr/4ppbp/p1p3p1/8/2BpP3/2N1B3/PPP2PPP/R2Q1RK1 b kq -|d4c3 c4f7 e8f7 d1d8
Db6eN|1255|plan|8/8/3n1p2/5P2/4P3/2kP2p1/4K3/4N3 b - -|d6e4 d3e4 c3d4 e2f3
8ZUE9|1256|mates|r3k2r/3pBpb1/p2Pp3/4q3/1pPn2Q1/3B1N2/PP3P2/2K4R b kq -|d4f3 h1h8 g7h8 g4g8
Spqru|1256|mates|r1b2r2/ppp3kp/4p2R/8/3nn1N1/P2B4/2PB2P1/R5K1 b - -|e4d2 h6h7 g7g8 g4h6
k7qfL|1256|mates|2r2Rk1/pp1N4/4P1p1/n6p/4q3/8/PP6/K4Q2 b - -|c8f8 f1f8 g8h7 d7f6
KVPUK|1261|trade|r3bq1k/pp2r1bB/2p1n1Q1/6B1/3P1P2/4P1R1/PP6/1K1R4 w - -|g5e7 e8g6 h7g6 f8e7
8OYdu|1262|mates|1Q3r1k/6pp/3p4/8/2P5/1Q1P1pP1/5KqP/R7 w - -|f2e3 g2e2 e3d4 e2e5
AOc3w|1262|fork|3r4/p2r1pbk/6pp/5b2/3P4/2P1BN2/PP1K4/5R1R b - -|f5e4 f3g5 h7g8 g5e4
cRVPV|1262|plan|Q5k1/4q1p1/4N2p/1p1n4/1n6/4P2P/5PP1/6K1 b - -|g8h7 e6f8 h7g8 f8g6 g8f7 g6e7
uTn15|1263|mates|r1k4N/2pb2p1/2p4p/8/4n3/pPb1B2P/P1P2PP1/2KR3R w - -|f2f3 c3b2 c1b1 e4c3
4HDlY|1264|fork|2r3k1/p3bppp/1q2pn2/2rp4/3Q1B2/1PN1P2P/P4PP1/2R1R1K1 b - -|b6a5 b3b4 a5d8 b4c5
V1zui|1264|mate|8/Q2R1pkp/6p1/pPp5/P1P1P3/1N3Pqr/6P1/7K w - -|h1g1 g3e1
nkVZf|1264|plan|8/5R2/5P1p/6k1/4K3/6r1/8/8 b - -|g3g4 e4e5 h6h5 f7g7 g5h6 g7g4
awwdR|1265|lure|r3r1k1/pp1QBpp1/7p/4N3/1P6/P3P3/4qPPP/3R2K1 w - -|h2h3 e8e7 d7e7 e2d1
dw4DD|1265|mate|1r1qk2r/p3p1bp/n1b1P1p1/1pp3B1/5Qn1/2N5/PPP3PP/2KR1BNR b k -|d8c7 f4f7
u4xCM|1265|fork|r1b2r2/1pp2pkp/3p1np1/p3q3/2B1P3/2N2P2/PPPQ2PP/R3K2R w KQ -|e1g1 e5c5 g1h1 c5c4
0OBgc|1266|fork|r3r3/p3k1bp/1p2bnp1/2p1R1B1/2Np4/8/PPP2PPP/4R1K1 b - -|e7f7 c4d6 f7g8 d6e8 f6e8 e5e6
gdT0R|1266|plan|8/1p1k1r2/p7/3R4/2nPr1p1/2P3K1/PP2R1P1/8 b - -|d7c6 d5c5 c6d7 e2e4
N6YiG|1267|pin|8/bPR5/5kp1/8/8/2P2NK1/6P1/1r6 w - -|c3c4 a7b8 g3g4 b8c7
pxBeP|1267|mates|4rrk1/pp3ppp/8/8/3P2P1/P3P2q/5Q1P/2R2R1K b - -|e8e3 f2f7 f8f7 c1c8 e3e8 c8e8 f7f8 f1f8
zAHUC|1270|fork|r1b1r1k1/1p4pp/p2P4/2b2p2/P3p2q/8/1PB1RPPP/R2Q1NK1 b - -|c8d7 d1d5 g8h8 d5c5
EFymt|1272|lure|8/4qppk/p5b1/7p/3rP3/5P2/2Q3PP/1RR4K w - -|c2c5 d4d1 c1d1 e7c5
xyN7a|1272|queen|8/1R5p/2k5/8/8/3KP3/rp4PP/8 w - -|b7b3 a2a3 b3a3 b2b1q
D8p2S|1276|reveal|2k1r3/1pp1bNpp/p1p5/5bB1/8/2NP4/PPP2nPP/R2KR3 w - -|d1c1 e7g5 f7g5 e8e1 c1d2 e1a1
5FfFN|1277|lure|6k1/2bq2pp/pp2pp2/5P2/1PQP4/PN4P1/7P/6K1 b - -|g8f7 f5e6 d7e6 c4c7
A7Fnq|1277|mate|1k1r4/6pp/p1R5/2N5/5B1b/8/6PK/4r3 b - -|b8a7 c6a6
80RfY|1278|plan|b7/8/5p2/2P5/5Np1/2K5/5kPP/8 b - -|a8g2 f4g2 f2g2 c5c6 g2h2 c6c7 g4g3 c7c8q
xEQ8W|1278|skewer|8/5p1k/6p1/q1KPQ2p/4B2P/8/8/8 w - -|c5d4 a5a1 d4c5 a1e5
56wy2|1279|pin|8/pKp5/P6p/3P2p1/5kP1/4Np1P/5P2/4b3 w - -|b7a7 e1f2 a7b7 f2e3 a6a7 e3a7
F6JXw|1280|reveal|r4rk1/pp2bppp/3q4/8/3n4/2NQ3P/PP3PP1/R1B2RK1 w - -|c1e3 d4f3 g2f3 d6d3
ThEwa|1280|reveal|r1b1kbnr/ppp1q1pp/5p2/3p4/1n6/1P1BP3/PBPN1PPP/R2QK1NR w KQkq -|b2a3 b4d3 c2d3 e7a3
deBKa|1280|plan|2r3k1/2r2p2/p1P1q1p1/1p1QP2p/1P3R1P/5RP1/8/7K w - -|d5d6 e6h3 h1g1 c7c6
gQKYY|1280|mates|r1b5/pp3p1p/2k1pn2/1N6/2P5/2K4N/PP3P2/3R4 b - -|a7a6 d1d6 c6c5 b2b4
r53oB|1280|mates|r2r2k1/2b2R1p/p4Q2/1p4pN/8/P5PP/5P1K/1q6 b - -|b1g6 f7g7 g6g7 f6g7
nINaI|1281|lure|rn2kb1r/pbp2ppp/1p3n2/2qp4/5P2/1B1P1N2/PPP2KPP/RNBQ3R w kq -|c1e3 f6g4 f2g3 g4e3
NHeHv|1283|mates|r1b2r2/pp1k2pp/2pN4/4p3/2pnP2q/N7/PPP3PP/R1B2QKR w - -|f1f8 h4e1 f8f1 d4e2
Vi0v2|1284|fork|1n3r1k/6b1/2p3p1/pBp1NpP1/P7/2P1P3/1P3P1B/6K1 b - -|c6b5 e5g6 h8h7 g6f8 g7f8 h2b8
0SzV4|1285|queen|1R6/1P2k3/4p1p1/7p/5P1P/1r1p1PK1/8/8 w - -|b8g8 d3d2 b7b8q b3b8 g8b8 d2d1q
diPmE|1285|mates|r3r2k/p3PBpp/2p5/1pn5/8/1P4P1/1P3PP1/2KR3R b - -|e8e7 h1h7 h8h7 d1h1
xpAjr|1285|plan|6r1/1bkp1p1N/2n3r1/1pb1pN1p/4P2P/P2B4/1P3PP1/R4RK1 w - -|g2g3 g6g3 f5g3 g8g3 g1h2 g3d3
56aK6|1286|reveal|8/6kp/3p3P/2pP1pp1/1p3qn1/1P3N1Q/4r1P1/5RK1 b - -|g7g6 f3h4 g5h4 f1f4
F4lB9|1286|queen|8/5p2/1P3kpp/4p3/4P3/p1r2P2/P2RK2P/8 b - -|c3c6 b6b7 c6b6 d2d6 b6d6 b7b8q
O0OGh|1286|pin|r6k/5p1n/p7/4PP1N/2p4R/7p/PPP3b1/2K5 b - -|a8d8 h5f6 h8g7 h4h7
3pjqo|1288|mates|8/pkp3Qp/2p5/8/1B1P1p2/P4P1b/1q1KR2P/8 w - -|d2e1 b2c1 e1f2 c1f1
RYQiR|1288|trade|6k1/3Rqpp1/8/2p2Qp1/2N1n3/1P4PP/4rP2/6K1 b - -|e4g3 d7e7 g3f5 e7e2
hZUXj|1288|pin|6k1/1R2b1pp/4p3/r2pPp2/3P4/5N1P/5PP1/6K1 b - -|e7d8 b7b8 g8f7 b8d8 a5a1 g1h2
DgB77|1289|plan|r4rk1/p4p1p/2p1b1p1/8/8/q7/PBP1Q1PP/2KRR3 b - -|a3a2 e2e5 f7f6 e5e6 a2e6 e1e6
KGiI9|1289|trade|R4r2/6bk/1pp5/4p1q1/1P2Pn2/3P1N2/Q1P2Br1/3N1K2 b - -|f8a8 f3g5 g2g5 a2a8
6exZz|1290|skewer|r3k2r/ppp2ppp/2p1b3/8/3PP2q/2P5/P1P3PP/R1BQKB1R w KQkq -|e1e2 e6g4 e2d2 g4d1
tLUjF|1290|mates|3r1r2/pp4pk/1q1N2bp/4Q3/8/6R1/PP3PPP/5RK1 w - -|d6c4 b6f2 f1f2 d8d1 e5e1 d1e1 f2f1 e1f1
7WBGL|1291|mates|r5k1/ppq2pp1/7p/1Pp2Q2/7r/1P6/1BPPBPPb/1R3R1K w - -|e2g4 h2g1 h1g1 c7h2
WLP8v|1291|free|r4rk1/pp4pp/8/8/2N5/n2QP3/Pq4PP/2RK3R b - -|a8d8 c4b2 d8d3 b2d3
rifNx|1291|queen|8/8/5k1P/2r2P2/6K1/8/6P1/8 b - -|c5f5 h6h7 f5g5 g4h4 g5g2 h7h8q
hcX8L|1292|fork|r4rk1/1pqn1ppp/8/p2p4/Q1p5/2P1P2P/PP3PP1/R1BR2K1 w - -|d1d5 d7b6 a4b5 b6d5
tgXAW|1292|queen|4q2k/6p1/6P1/5P2/3Q2K1/4p3/8/8 w - -|g4f4 e3e2 d4c3 e2e1q c3h3 h8g8
Kdead|1294|mates|8/3q1p1k/1b4p1/p3BP2/P3Q3/1Ppp1PNb/7P/7K b - -|d3d2 e4h4 h7g8 h4h8
gJv3O|1294|trade|6r1/p6q/2k1p3/2Pn4/3P1p2/1R3QB1/P7/1R4K1 w - -|b3b6 a7b6 b1b6 c6c7
L1Prx|1295|mate|3r2k1/p1Q3pN/8/2PppqN1/8/7P/Pr2K3/5R2 w - -|e2e3 d5d4
imHHS|1295|pin|8/pp1r2k1/2p2q2/P2p4/3P2Qp/6b1/1P2R1B1/6K1 b - -|g7h6 e2e6 d7d6 e6f6
dyvIc|1296|skewer|5b2/1b2k1p1/p3p3/8/5n1R/2N5/3p4/3B2K1 b - -|g7g5 h4h7 e7f6 h7b7
yChFc|1296|reveal|1R6/5p2/1p1n2r1/4kN2/4P3/5PP1/5K2/8 w - -|b8b6 d6e4 f3e4 g6b6
lervj|1297|fork|5rk1/5ppp/6q1/2Q5/1P6/3n1BP1/P4RK1/7R w - -|c5h5 d3f4 g2g1 f4h5
z2oIM|1297|mates|3r1rk1/pppR1Rpp/8/q2P4/8/8/P3Q1PP/6K1 b - -|f8f7 d7d8 f7f8 e2e6 g8h8 d8f8
O0qyh|1298|reveal|7r/1p5p/1kp3PR/8/1KR5/1P3r2/8/8 b - -|f3f6 g6g7 h8g8 h6f6
THNSj|1298|mate|6k1/pbNpn1p1/1p4r1/8/3n4/2b3P1/PPP2P1P/R1B2RK1 w - -|b2c3 d4e2
6HJYv|1299|plan|r2q1rk1/ppp2p2/3p3Q/2bPp3/4P3/5N1P/PPn2PP1/R2K3R b - -|c2a1 f3g5 d8g5 h6g5
jyKXW|1299|plan|5rk1/2R4p/p1p2qp1/3p4/8/4Q2P/P1P2PP1/6K1 w - -|e3c5 f6a1 g1h2 a1e5 g2g3 e5c7
oz668|1300|mate|5Q2/1p2R1p1/2b3kp/2p4N/6PP/5r2/8/6K1 b - -|f3f8 e7g7
IrdWO|1301|lure|r2q3k/p1pn1pr1/1p2p1pp/8/3PQ2P/2PB2R1/PP4P1/5RK1 b - -|d7f6 f1f6 d8f6 e4a8
WdfWE|1301|plan|5rk1/pp3p1p/2b1pPp1/3pP1Q1/q4P2/5N2/P6P/R6K b - -|g8h8 g5h6 f8g8 f3g5 a4e4 g5e4
D0ACq|1302|trade|1b1r1rk1/1Q6/p4q2/1p2pp1B/8/6P1/P4PK1/7R b - -|f8f7 h5f7 f6f7 h1h8 g8h8 b7f7
DV7fJ|1305|reveal|r3k2r/pp3ppp/2n1p3/2bq4/8/4PQ1P/PP3PP1/R1B1KB1R w KQkq -|f1b5 c5b4 e1f1 d5b5
BNJ3V|1306|mates|6k1/p4ppp/8/1P2n3/P7/3bPP2/Q2R2PP/2K1qB1R w - -|d2d1 e1c3 a2c2 c3c2
dAZ0l|1306|plan|r6r/ppk1p1b1/2nqbnB1/3p2Bp/3P3P/1QP2PP1/PP1N4/2KRR3 b - -|h8f8 g5f4 d6f4 g3f4
wzFWs|1306|fork|4n3/2p3k1/1p1p1q2/1P1P1p2/1P2p3/r3P1P1/2Q1BK2/2R5 b - -|f6g5 c2b2 g7g6 b2a3
19I6L|1307|plan|2r2r1k/5Qpb/p1Bb3p/1pp1p3/6Pq/PP1PP2P/1BP2P2/R4RK1 w - -|f7h5 h4h5 g4h5 c8c6
UZFFJ|1307|mates|1rb2rk1/pp3p1p/1q1p2P1/3B4/3QP3/6R1/P5PP/2R4K b - -|b6d4 g6f7 g8h8 g3g8 f8g8 f7g8q
X5mSV|1307|mates|r1b1k2r/1pqpbpp1/p3p3/2p3Bp/3nP1n1/2NP1N2/PPPQ1PPP/R2R1BK1 w kq -|g5e7 d4f3 g2f3 c7h2
bDrKX|1308|free|2q5/2BR2b1/3p2rk/2pPp2p/2P1Pp2/5Q1P/6P1/7K w - -|d7d6 c8c7 d6g6 h6g6
lclIO|1308|mates|R5k1/5p1p/4nPp1/2p5/2q5/7P/1r4B1/3R3K b - -|e6f8 a8f8 g8f8 d1d8
E8J7S|1309|mates|r5rk/5p2/2q5/pN3Q1P/5Pp1/1P6/P4PK1/3R3R w - -|g2g3 c6f3 g3h4 f3f2
rlTo6|1309|mates|r1b3rk/5p1Q/3ppP2/ppq1n3/2n1P3/1BN3R1/PPP4P/R1B1K3 b Q -|h8h7 g3h3 h7g6 h3h6
iU6da|1311|reveal|3r2k1/p2r1ppp/2pb3q/2p5/2N1p3/QP2P1P1/P1P2P1P/1R1R2K1 w - -|a3a6 d6g3 f2g3 d7d1 b1d1 d8d1
S7Hxw|1312|queen|8/8/3Kp3/4Bp2/5P2/pk6/1P6/8 w - -|d6e6 a3a2 e6d5 a2a1q
ciWMm|1312|reveal|4r3/2k1B1pp/4R3/2P2p2/3b4/8/4KPPP/8 b - -|d4c5 e7d6 c7d7 e6e8
tPrRI|1312|fork|r1b1kbnr/pp1ppppp/2n5/8/1q2P3/2N1BN2/PPP2PPP/R2QKB1R w KQkq -|d1d5 b4b2 a1b1 b2c3
DEUQl|1313|queen|8/8/Pk6/1P2r3/2p3p1/2P1p1P1/2B1K3/8 b - -|b6b5 a6a7 e5e8 c2e4 b5b6 a7a8q e8a8 e4a8
lsHXx|1314|mate|r2q1r2/ppp2kp1/3pb1B1/2b1p1P1/4Pp2/2PP4/PP1B1PPQ/R3K2R b KQ -|f7g6 h2h5
SjXMG|1315|lure|2Q2k1r/4p3/3pPnpp/2pq4/5P2/2B5/r5PP/2R2RK1 b - -|f8g7 c3f6 g7f6 c8h8 f6f5 h8f8 f5g4 h2h3
T5XVx|1317|plan|r2qk2r/pp3ppn/n3p2p/2p4P/3PNQ2/2P2N2/PP3PP1/R3K2R b KQkq -|c5d4 e4d6 d8d6 f4d6
ISU13|1318|mate|r1bq1bnr/pp2kQp1/2n4p/2p1NP2/2p5/2P5/PP1P1PPP/RNB2RK1 b - -|e7d6 e5c4
k8aiT|1318|plan|3r1r2/2q3kp/p3bppN/8/P6Q/1P6/1BP3PP/5R1K b - -|c7c2 b2f6 f8f6 h4f6
wRe6G|1318|trade|r5k1/5ppp/r2qp3/2pp4/1n6/P3PN1P/1Q3PP1/R4RK1 b - -|c5c4 a3b4 a6a1 f1a1 a8a1 b2a1
S1iHH|1320|mates|r3qr1k/p1p3pp/b1p3n1/5pRQ/5P2/1BPP3P/PP4P1/R1B3K1 b - -|a6d3 h5h7 h8h7 g5h5
3sYeq|1321|mate|rn1q1rk1/pp3pb1/5nN1/2p1p1P1/6b1/P2Q4/BPP2PP1/R1B1K2R b KQ -|d8d3 g6e7
LkrPB|1321|reveal|1r6/p3kpQp/4pnp1/8/bqppP1PP/1P3P2/PKP5/3R1B1R w - -|d1d4 c4c3 b2c1 b4d4
7FIzc|1322|queen|8/8/1p3K2/pP4p1/k3P3/7P/8/8 b - -|a4b5 e4e5 a5a4 e5e6 a4a3 e6e7 a3a2 e7e8q
Azsu2|1322|skewer|8/7p/5k2/p4p2/7P/1P4R1/2r2KP1/8 w - -|f2e3 c2c3 e3f4 c3g3 f4g3 f6e5
CsssI|1323|reveal|3r1rk1/p3ppb1/1p4pp/4p3/4N2Q/q7/5PPP/R3R1K1 b - -|a3b4 e4f6 g7f6 h4b4
Tte8X|1323|trade|r4rk1/p5pp/1p2p1q1/3p4/2PPp3/1NR3bP/PP3QP1/5RK1 w - -|c3g3 f8f2 g3g6 f2f1
2XxbM|1325|lure|r2r2k1/4qpp1/pQ5p/2n5/3p4/P7/1PP2PPP/3RR1K1 b - -|e7d6 e1e8 d8e8 b6d6
OLbeK|1325|plan|2r3k1/5pp1/pp2p2p/3bq3/P6P/2P2P2/1R4P1/1B1Q3K b - -|e5c3 b2c2 c3c2 b1c2
PM2oI|1326|plan|8/pp1R1p1k/2p3pp/2b5/P2p1qN1/1P4PP/2Q2PK1/4r3 b - -|f4e4 c2e4 e1e4 g4f6 h7g7 f6e4
rcEG6|1326|pin|8/2p5/1k4P1/8/1p5q/8/6Q1/6K1 b - -|h4d4 g2f2 c7c5 f2d4
zysAd|1326|queen|3r4/5P1Q/8/1P3nk1/5p2/8/1P4PK/4r3 b - -|e1e6 h7g8 d8g8 f7g8q
qAL4O|1327|reveal|r1b2rk1/pp3pbp/1q2p1p1/2npP3/5PP1/PBN1QN1P/1PP5/2KR3R w - -|b3a2 c5b3 a2b3 b6e3
Ncgot|1328|mates|r2qr1k1/ppp2p2/2n3BP/3pp3/3P2b1/2P1P3/PPQN1PP1/R3K2R b KQ -|f7g6 c2g6 g8h8 g6g7
HBzXu|1330|pin|8/p3b1pk/1p2p1qp/4P3/P1PPb3/7P/3B1QP1/5RK1 w - -|d4d5 e7c5 g1h2 c5f2
4bW48|1331|plan|5r2/1b3p1k/4pQpp/1p2P3/2pN3P/1pP2P2/1P1q2PK/6R1 b - -|d2b2 d4e6 f7e6 f6f8
4Nbvk|1332|free|r3kb1r/ppp2ppp/2p1b3/4N3/3qN3/8/PPPP1PPP/R1BQK2R w KQkq -|e5f7 d4e4 d1e2 e4e2
PJh9D|1332|fork|8/1Q2n1k1/p5p1/1pp1P1q1/8/3B4/PP4PP/6K1 w - -|b7a6 g5e3 g1f1 e3d3
8BEuq|1333|fork|6k1/q4pp1/p3p2p/1p3n2/4N1P1/P1PQ3P/1P3P2/6K1 b - -|f5h4 d3d8 g8h7 d8h4
F1JnH|1334|trade|r4rk1/3nbppp/3p4/4p3/1P6/P3nB2/3N1PPP/R4RK1 w - -|f3a8 e3f1 g1f1 f8a8
NpKUg|1334|plan|4k1r1/r4p1p/p4R2/1pB1p3/4b3/8/P1PR2PP/6K1 b - -|g8g6 f6g6 e4g6 c5a7
2baaW|1335|mate|3r2k1/Qpp3p1/6q1/4p3/4Nn2/2P4P/1P4P1/5RK1 w - -|a7b7 g6g2
VmN60|1336|mate|rn1qk3/pb2b2Q/1pp1B3/3p2r1/3PR3/2P5/PP3PPP/RN4K1 b q -|d5e4 h7f7
cXKNc|1336|reveal|r2qk2r/pbp4p/1p3pp1/8/3np3/3P4/PBPQBPPP/R4RK1 w kq -|d3e4 d4f3 e2f3 d8d2
th1Ka|1337|lure|1r1q1r2/p2p2bk/b1p1p3/3n2pQ/4N2N/PP6/2P2PPP/2R1K2R b K -|g7h6 h5g6 h7h8 g6h6
Ggk6j|1338|pin|r2q1r2/3nppbk/p1bp4/1p5p/4P2P/2N2P2/PPPQBB2/2K3RR w - -|d2g5 g7h6 f2e3 h6g5
6SoQF|1341|plan|8/1b4k1/p3r1rp/1p6/7P/5Q2/P3RRPK/3q4 b - -|d1d7 f3f8 g7h7 f2f7 d7f7 f8f7
iast0|1341|free|2r2r2/4ppkp/p2p2p1/8/1p2P3/1NNn1P2/PPR3PP/3R2K1 b - -|b4c3 d1d3 c3b2 c2b2
Klma4|1342|skewer|8/7p/5p2/1rk5/5P2/3K4/1p5P/1R6 b - -|c5b4 b1b2 b4c5 b2b5 c5b5 d3e4
5JeCV|1343|mates|rnb1k2r/pp1p1ppp/1q2pn2/2b3B1/8/2N2N2/PPP1PPPP/R2QKB1R w KQkq -|g5f6 c5f2 e1d2 b6e3
miRiN|1344|mate|r2q1rk1/2p2ppp/p1b5/1pb1pPB1/4n3/1P1P3P/1PP3PN/R2Q1R1K w - -|g5d8 e4g3
QUZ81|1345|plan|8/p6k/1pp3pp/8/1PP5/PB2pp1P/3r1rPK/2R3R1 w - -|c1e1 f2g2 g1g2 d2g2
7urz1|1346|trade|rnbqkb1r/4pp1p/p2p2p1/1p1N4/3Nn3/4B3/PPPQ1PPP/R3KB1R w KQkq -|d4b5 e4d2 b5c7 e8d7
7v8ZF|1346|skewer|8/p1k5/2p5/1r6/1P2K1pR/4P1P1/5P2/8 w - -|h4g4 b5b4 e4f3 b4g4 f3g4 a7a5
TCIc8|1346|mates|8/5p1k/5R2/p5P1/2b5/1p4KP/1Bp1r3/8 b - -|a5a4 f6h6 h7g8 h6h8
a1pYT|1346|lure|8/R1Kr4/4k3/4r3/8/8/8/2R5 w - -|c7b8 e5b5 b8c8 d7a7
os2Un|1346|mates|4k3/1p3rp1/pR1pp1Qp/2p1q2P/P3Pr2/3P4/2P3P1/1R5K w - -|b6b7 f4h4 h1g1 e5d4
zmx2N|1346|skewer|r1b2qr1/ppp2k1p/3p1b2/7Q/3p4/8/PPP2PPP/RNB1R1K1 b - -|f7g7 c1h6 g7h8 h6f8
EG8Di|1347|fork|8/5p1p/k1p1p1p1/p1Pr4/3R1P2/2P5/5KPP/8 b - -|a6b5 c3c4 b5c5 c4d5
Ht4p5|1348|reveal|1kr4r/p5b1/Pp6/1P1p1Rp1/3p4/4P1P1/3B3P/R5K1 w - -|f5g5 d4e3 d2e3 g7a1 e3f4 b8a8
nQmEf|1349|pin|6k1/8/8/1p6/1B6/1p5P/3prPP1/5RK1 w - -|g2g3 e2e1 b4d2 e1f1 g1f1 b3b2
pFQo3|1349|lure|r3r3/1pq2n2/n1ppk1p1/1p1P2B1/4P3/1PQ4P/P1P2PP1/R4RK1 b - -|c6d5 c3f6 e6d7 f6f7
FKPb0|1350|trade|8/r7/6KP/2R5/8/2k5/2p5/q6R b - -|c3b4 h1a1 a7a1 c5c2
Gnnfl|1350|fork|b4r2/Q1R2pk1/p3p1pr/p2p4/3N1P2/4PB1P/1q4P1/6K1 b - -|h6h8 d4e6 g7g8 e6f8
lpoXf|1350|mates|4k1r1/p4p1p/2pqpQ2/2p5/2P3r1/3P4/PP3PP1/R1B1R1K1 w - -|g2g3 g4g3 f2g3 d6g3 g1f1 g3g2
r2qDx|1350|mates|r4r2/ppp4k/1q1b2pp/8/4N1n1/1PQ5/P5PP/3R3K b - -|d6h2 d1d7 f8f7 d7f7 h7g8 c3g7
64jWP|1352|fork|3r2k1/2q2pp1/p7/3r3p/PpN4P/1P1n2P1/5P2/1Q1R1RK1 b - -|c7d7 c4b6 d7f5 b6d5
aAd6m|1352|fork|8/1p6/p1p1Rb2/5pkp/1P6/P2r1N2/6K1/8 b - -|g5g6 f3e5 g6g7 e5d3
3yZBY|1354|fork|r3k2r/1ppq1p1p/p1n3p1/3n4/2P1NP2/1P1PB3/1P1K1Q1P/4R1R1 b kq -|d5e3 e4f6 e8d8 f6d7
w2ujC|1354|lure|2r3k1/6p1/ppq2p1p/4pP2/P7/1P4QP/6P1/3R3K b - -|c6c3 d1d8 c8d8 g3c3
6LjaJ|1355|plan|8/1p1k1p2/1Pp5/2PnQ3/4pP2/8/5q2/3R3K w - -|e5e4 f2h4 h1g1 h4g4 g1f2 g4d1
Cbxe7|1355|lure|1r2r1k1/p1p2pp1/2pn3p/2q5/2N5/1P5P/P1Q2PP1/2R1R1K1 w - -|c4d6 e8e1 c1e1 c5c2
e4xq7|1355|fork|r4rk1/3b2p1/4p3/1p1pPqPp/nPpP4/2P2N1P/4B1K1/R1Q2R2 w - -|f3h4 f5e4 e2f3 e4h4
0vlON|1356|mates|4r3/1pq1rpk1/p1p3p1/2Ppn3/1P3Q1R/P3P1P1/6BP/5RK1 b - -|e8h8 f4f6 g7g8 f6h8
nWJCa|1356|mates|5rk1/6b1/3p2pp/pB1Pp3/PpR1P3/1P1Q4/3N2PP/4q1K1 w - -|d2f1 e1f2 g1h1 f2f1 d3f1 f8f1
y1w5g|1358|reveal|2kr1b1R/pp1b1p2/1qn1pp2/3pP3/3p4/3B2P1/PPP2PP1/R1BQK3 w Q -|e5f6 f8b4 e1f1 d8h8
owQvH|1359|lure|8/1b1r4/p3R1k1/P1R2r1p/1p6/1P1P4/2P3PP/6K1 b - -|g6g5 h2h4 g5h4 c5f5
DYoA6|1360|mate|r4r1k/2b3pp/2N5/3QP3/1P4n1/2N2p1n/P4P2/R3RK1B w - -|c3e4 g4h2
ILwMP|1360|free|r1b1k2r/4qp1p/p3pN2/1p6/3b4/1P3Q2/P4PPP/2R2RK1 b kq -|d4f6 f3a8 e8g8 c1c8 f8c8 a8c8
is0YR|1360|mate|r1bk2nr/1ppp1pp1/p5qp/3Nn1N1/1Q5P/4P3/2P2PP1/3RKB1R b K -|e5c6 b4f8
mTpPd|1360|pin|rn3rk1/p1pp4/1p2p3/6P1/6qp/3P2P1/PPP1NPK1/R2Q1R2 w - -|e2f4 f8f4 d1g4 f4g4
zdjR3|1360|reveal|1k1r3r/pp3pBp/b2p1Np1/3P2q1/5n2/2R3N1/PP3PPP/3Q1RK1 w - -|d1d2 f4h3 g2h3 g5d2
Uuuxb|1362|plan|5k1r/p2R1p2/b1p1p1pP/1pP1P1q1/1P6/2p5/P1K2QP1/8 b - -|g5f5 f2f5 e6f5 d7d8 f8e7 d8h8
vMEEj|1362|pin|r4rk1/ppp2ppp/4b3/1B6/3Q4/5qP1/PPP4P/1K1R3R b - -|a8d8 d4d8 f3h1 d8f8 g8f8 d1h1
0DyzF|1365|queen|8/p5kp/6p1/6b1/N5P1/1P2p1qP/P3Q3/5R1K w - -|e2f3 g3f3 f1f3 e3e2 h1g2 e2e1q
MQkW5|1365|mates|r3kb1r/pp3pp1/4P3/3pq1N1/1p5P/P2PBQ2/2n1K3/1N6 b kq -|c2e3 f3f7 e8d8 f7d7
Hvj2K|1366|fork|6r1/rP2k3/p1bNp2p/P1p1Pp2/3n1P2/3B4/3N1K1P/1R6 b - -|g8b8 d6c8 e7d7 c8a7
jzQPt|1366|mates|r3r3/pp6/5R2/2p2R1k/3p4/PP1P4/2P1p2q/1KB5 b - -|h5g4 f5g5 g4h4 f6h6
JBOUI|1368|fork|2kr3r/ppp2p1p/2nbpn2/6pq/6b1/2NPB1P1/PPP1BP1P/R2QNRK1 w - -|c3e4 g4e2 e4f6 e2d1
P8MSa|1369|mates|5r1k/p5p1/1p6/4B2p/7P/4Q1PK/Pq6/8 b - -|b2f2 e3h6 h8g8 h6g7
7Db2Z|1371|queen|8/7P/8/2p5/p2bk1R1/7K/Pr6/8 b - -|e4d5 g4d4 c5d4 h7h8q
L5y8S|1371|reveal|r2q1rk1/pp3ppp/1np1bn2/P7/1bpP4/2N3P1/1P1BNPBP/R2Q1RK1 b - -|b6d5 c3d5 e6d5 d2b4
Oc4hc|1371|trade|2rr2k1/1b2bppp/n2ppn2/4P3/p2P4/P2N2P1/1B1N1PBP/R3R1K1 b - -|b7g2 e5f6 e7f6 g1g2
UfzKY|1371|trade|r3r1k1/ppp2ppp/1bp1bn2/8/2P1q3/1QN2N2/PP3PPP/R1B2RK1 b - -|e6c4 c3e4 c4b3 e4f6 g7f6 a2b3
fAT0l|1371|mates|5r2/p4pkp/1p1r1NpP/2n2R2/8/P7/1PP5/1K4R1 b - -|g7h6 g1h1 h6g7 h1h7
HMpgG|1372|plan|2R5/p2r1ppk/1p1q1np1/3P4/6P1/7P/P5B1/4Q2K b - -|d7e7 e1h4 f6h5 g4h5 e7e1 h4e1
TEOQr|1372|plan|6k1/pp6/2pn2Rp/5ppB/8/5QPP/Pq1r1PK1/8 b - -|g8h7 g6d6 d2d6 f3f5
gG9Wk|1372|mates|5r1k/5q1p/p2r1p2/5Q2/1p1p1R2/6R1/PP4PP/7K b - -|f7a2 f5h7 h8h7 f4h4
kIu79|1373|mates|5b1r/6pp/R7/7R/3P4/2P1KBp1/7r/6k1 b - -|h2h5 a6a1 g1h2 a1h1
Uk6xg|1375|pin|8/1p6/p5n1/1k2nRP1/2q4p/2P5/P4K1B/3R4 b - -|b5a4 d1d4 a4a3 d4c4
yzit7|1376|fork|r1b1k1nr/pppp1pBp/2nb4/8/5p1q/1P2P3/P1PP2PP/RN1QKBNR w KQkq -|e1e2 h4g4 g1f3 g4g7
0fvla|1377|mates|r2q1rk1/pp2pp1p/3p1npQ/2p3N1/2P1P3/P1N4P/1P3PP1/n2K3R b - -|a1b3 c3d5 f8e8 d5f6 e7f6 h6h7 g8f8 h7f7
5a6Op|1377|skewer|1r2k3/7R/8/3pp3/6P1/1p2r2P/5R2/6K1 b - -|b3b2 h7h8 e8d7 h8b8 e3e1 f2f1
GiGrD|1377|reveal|r4rk1/1ppq1pb1/p2pbnpp/P7/3QP3/2N3PP/1PP2PB1/R1B2RK1 w - -|g1h2 f6g4 h3g4 g7d4
hTGBH|1377|fork|8/8/1p5p/6p1/3kN1P1/PP1n4/2R3K1/8 w - -|e4f2 d3e1 g2f1 e1c2
Pazh8|1378|plan|8/pr2kppR/4p3/8/8/P1p5/5PPP/4R1K1 w - -|e1c1 c3c2 g1f1 b7b1 f1e2 b1c1
itp00|1378|mates|3r2rk/p4R1p/2p2Pp1/2p1p1Q1/2P3P1/1P5P/P3q3/5RK1 b - -|d8d3 f7h7 h8h7 g5h4
QGwQI|1380|reveal|rb6/pp2Qrk1/1qp4p/5p2/4N3/P4N2/1P3PPP/2R2RK1 w - -|e7e8 b8h2 f3h2 a8e8
feoDO|1380|trade|r6k/p1N2Bbp/2p3p1/8/8/6BP/PPbp2P1/5RK1 b - -|d2d1q f1d1 c2d1 c7a8
j0Heh|1380|queen|8/p7/3k1P2/8/8/n4K2/r7/4R3 b - -|a3c4 f6f7 c4e5 e1e5 d6e5 f7f8q
3s3Xh|1381|reveal|rq4k1/7n/4p1p1/p1p1n3/3pPQ1P/P1pP4/1P2BP2/R3K2R w KQ -|b2c3 e5d3 e2d3 b8f4
LBIkG|1381|lure|rn1qkb1r/pp2pppp/2p5/3nPb2/2B2B2/5N2/PPP2PPP/RN1QK2R b KQkq -|d5f4 c4f7 e8f7 d1d8
IFtnX|1382|lure|1k6/1pp5/p2r4/8/P4Q2/1PP1P3/2KPq3/3R4 w - -|f4f1 d6d2 d1d2 e2f1
X1YFe|1382|pin|4qrk1/p2r1pbp/1p2p1p1/2p1P3/2P1QP1B/7P/PP4P1/3R1RK1 w - -|e4c6 d7d1 c6e8 d1f1 g1f1 f8e8
fmU5J|1382|pin|6k1/1p3p1p/1R4p1/p7/2P1r3/1P4PB/r4BKP/8 w - -|b6b7 e4e2 g2f3 e2f2
CrXJV|1383|mates|2kr3r/pppb1pp1/3b4/qN5p/P2B4/1Q3P2/2P1n1PP/RR5K b - -|e2d4 b5d6 c7d6 b3b7
jMZBD|1383|pin|5nrr/1pq1k3/p1b1pp1p/8/3p3Q/2N2N1P/PPP2PP1/3RR1K1 w - -|h4d4 c6f3 c3d5 f3d5
AXqIZ|1384|mates|r4rk1/pR3Nbp/n2p2p1/2pQ4/2P5/7P/P2BKPP1/7q b - -|a6b4 f7h6 g8h8 d5g8 f8g8 h6f7
kUgyU|1384|mates|r1b2Qk1/p4pp1/2B1p2p/2p1P3/2n1NP2/2P5/P1q3PP/R2R2K1 b - -|g8f8 d1d8 f8e7 d8e8
mV3aN|1384|fork|8/p4k1p/3q1pp1/3p4/P1pN2Q1/4P1PP/5P1K/1r6 b - -|f7g7 d4f5 g7f8 f5d6
0JQKs|1386|trade|4r1k1/5ppp/1p3n2/3p4/4q3/1Q1B4/PP5P/K1R5 b - -|e4e1 c1e1 e8e1 d3b1
5IJQv|1386|pin|2kr1b1r/p4ppp/4q3/P4n2/4bB2/3P1N2/2P1BP1P/R2QK1R1 w Q -|d1b1 e4f3 b1b8 c8d7 b8a7 d7e8
LU7BO|1386|pin|5r1k/6R1/p3p3/2P4N/1r5q/1P5P/P3Q3/4K1R1 w - -|g1g3 b4e4 g7g4 e4e2 e1e2 h4h5
N2Pgd|1386|pin|r7/pp2kp1p/1n2pp2/1Prq4/1Q6/P2P4/5PPP/1R1R2K1 b - -|a8c8 d3d4 d5c4 d4c5
gfNIy|1386|skewer|8/8/5k1B/1p6/4P3/1Pb5/3pK3/8 b - -|f6e5 h6g7 e5e4 g7c3 d2d1q e2d1
OzA1R|1387|pin|3r2k1/pp3ppp/1q2b3/4P3/3r4/1P2Q3/P3B1PP/R4RK1 w - -|a1d1 d4d1 e3b6 d1f1 g1f1 a7b6
VynTj|1387|mates|1Q3rk1/R1P4p/8/p7/P3p3/3bP3/3K1P2/7q b - -|h1b1 b8f8 g8f8 c7c8q
bkR6z|1389|plan|8/3R4/2r5/p3rp1p/P1B2k2/1P3P2/5KP1/8 b - -|h5h4 d7d4 e5e4 f3e4
f3Km6|1389|fork|4r3/2P2q1k/B5p1/4Q2p/8/6NK/8/8 w - -|e5c3 f7e6 h3h2 e6a6
xGpCY|1389|fork|8/k2p4/1p2q3/p1p1P2r/P3R2p/4Q2P/6P1/7K b - -|a7a6 e3e2 c5c4 e2h5
vLkIo|1390|fork|8/8/3k4/1p3ppp/1P6/7P/2b2KP1/5N2 b - -|d6d5 f1e3 d5d4 e3c2 d4c3 c2e3 f5f4 e3d5
TxGuu|1391|plan|1r3r1k/6pp/p3Rp2/Pn1B2P1/1Pp2q1P/2P5/2Q5/3R2K1 w - -|e6e4 f4g3 c2g2 g3g2 g1g2 b5c3
hVtSb|1391|lure|6k1/1p3p1p/2p3p1/2Qp4/1K3P2/1P5P/R5B1/4q3 w - -|c5c3 c6c5 b4c5 e1c3
yrc30|1391|pin|3r3k/1p4p1/p2b3p/6q1/5r2/3BR2Q/PPP2P2/5R1K w - -|e3g3 f4h4 g3g5 h4h3
Ms3kw|1392|plan|4rbk1/1p1R1ppp/pq6/5N2/P5QP/2P2P2/1P4P1/7K b - -|b6b2 f5h6 g8h8 h6f7
YyFxQ|1392|mates|r1b1k2r/1pqp1ppp/p3p3/2b1n3/4P1n1/1BN2N2/PPPBQPPP/R4RK1 w kq -|c3a4 e5f3 g2f3 c7h2
71UGE|1393|reveal|r3r3/pp2qk2/2p4p/4b1p1/4Q2P/6B1/PPP2P1P/2KR3R w - -|h4g5 e5b2 c1b2 e7e4
7MQCi|1393|lure|3rrn1k/pp1q1p2/5p1p/3p1bp1/2P5/3BB2P/PP3PP1/2QRR1K1 w - -|e3a7 e8e1 d1e1 f5d3
nIfBx|1393|skewer|4r1k1/pp1q1ppp/5nb1/8/5B2/1B2p2P/PP2QPP1/5RK1 w - -|f2e3 g6d3 e2d1 d3f1 d1d7 f6d7
wWa4f|1393|lure|5nk1/5ppp/R2Np3/4P1q1/3N4/5QK1/1r5P/7R w - -|f3g4 b2g2 g3g2 g5g4 g2f2 g4d4
5pFuE|1394|plan|2r3k1/1b1p1ppp/1p2p3/p3P3/3P1N2/1q2BPQ1/2r3PP/4R1K1 b - -|a5a4 f4h5 b3e3 e1e3
RY5jK|1394|skewer|5r2/8/2pR1p2/4pBp1/1P2P1P1/3k1P2/r7/2K5 b - -|d3c4 f5e6 c4b4 e6a2
b7unu|1394|mates|4r3/p4Q2/1p3p1p/1P4p1/b1R4k/4qP1P/8/4rR1K b - -|h4g3 c4g4 g3h3 f7h5
f6c6d|1394|fork|1r1qk2r/pp2Bppp/3p4/3Pp3/4n3/1Q6/PP3PPP/RN3RK1 b k -|d8e7 b3a4 b7b5 a4e4
KgWyk|1396|queen|8/6p1/7p/6bP/2k1K1P1/p1p5/P1R5/8 w - -|c2e2 g5d2 e2f2 c3c2 f2d2 c2c1q
Xa5CR|1396|mates|4r1k1/5p1p/6p1/4r2q/3R4/2P1Q3/1P4PP/3R3K w - -|e3d2 h5d1 d2d1 e5e1 d1e1 e8e1
SkyDV|1397|fork|4r1k1/1p4p1/p5Pp/4P2P/P2Nbp2/4n3/3R2PK/1R6 w - -|b1b6 e3f1 h2g1 f1d2
WNmNc|1398|free|7n/6KP/8/8/p7/8/2kN4/8 b - -|c2d2 g7h8 d2c2 h8g8 c2b1 h7h8q
8SLbf|1399|lure|r5k1/2BQrpp1/p4b1p/2R5/8/1qP3P1/1P3P1P/1R4K1 w - -|d7d5 b3d5 c5d5 e7c7
nQIXY|1399|mate|7r/pppk4/3b1p2/3p2p1/3P2Kr/2P1R2p/PP1NNP2/7R w - -|g4f3 g5g4
by3wF|1402|plan|N7/pQ6/3p2pk/2q3n1/4P3/5K2/P2P1PPP/8 w - -|f3g3 c5e5 f2f4 g5e4 b7e4 e5e4
4U8i5|1403|skewer|8/1pb2p2/p1p1pk2/5n2/2N3P1/5P2/PPPK1B2/8 b - -|f5e7 f2h4 f6g6 h4e7
eGE13|1403|plan|rnbqkbnr/1p3ppp/p2p4/3N4/3BP3/7P/PPP2PP1/R2QKB1R b KQkq -|c8e6 d4b6 d8h4 d5c7
tk6q1|1403|plan|r2qr1k1/ppp1npp1/1bbp4/4pPQ1/4P3/2PP2NP/PP4BK/RN3R2 b - -|e7c8 f5f6 d8f6 f1f6
f1yq6|1404|queen|1r4k1/p2Q2pp/5p2/4b3/2P5/2qP4/Pp3PPP/1R2R1K1 w - -|d3d4 c3e1 b1e1 b2b1q
nSLF8|1404|fork|rr6/2R5/P2p3k/RP1q1bp1/4p2p/2P4P/5PP1/2Q3K1 b - -|b8b5 c3c4 b5a5 c4d5
dLFw2|1405|plan|6k1/p4p1p/1q4p1/3P4/1p3P2/1Pr1r2P/P3Q1PK/R3R3 w - -|e2f2 e3h3 h2g1 h3h1 g1h1 b6f2
5a9eQ|1407|mates|3Q4/pr3p1k/2p1q1p1/3pbBRp/1P1P1P2/2P5/P6P/7K b - -|e5f6 g5h5 h7g7 d8h8
bDnbO|1407|skewer|r4k2/3q1p1R/p1n1p3/3pP1r1/P1pP2P1/2P4P/2Q3K1/5R2 b - -|g5g7 h7h8 f8e7 h8a8 d7b7 a8h8
iZleu|1407|trade|2r2r1k/1p2Bpbp/p1b2qp1/8/1P4P1/5P2/4RQ1P/3R2K1 b - -|c6f3 e7f6 f3e2 f6g7 h8g7 f2e2
VbEGQ|1408|mate|5rk1/6pp/p1p1b3/3p4/3Q4/2P2Bnq/PP6/R4RK1 w - -|f3g2 g3e2
flVxY|1408|reveal|2r2rk1/p2b1ppp/6q1/3pPP1N/3p3Q/3p4/PPP3RP/2R3K1 b - -|g6h6 h5f6 g8h8 h4h6 g7h6 f6d7
xigpu|1408|queen|8/7p/p3kP1K/1p2P3/P7/8/8/8 b - -|b5b4 h6g7 b4b3 f6f7 b3b2 f7f8q
MYpEt|1409|pin|r1bqr1k1/p1p2ppp/1p1b4/3pn3/3P4/2P1Q2P/PPBN2P1/R1B2RK1 w - -|d4e5 d6c5 d2f3 c5e3
65lcQ|1410|mates|r1b3rk/pp4pp/1b6/4N3/8/2P1P1Q1/PP4PP/5K2 b - -|c8e6 e5g6 h7g6 g3h4
V984t|1410|fork|1r1qk2r/pBp2ppp/8/4P3/3n4/8/PPPQ2PP/R3K2R w KQk -|b7e4 d8h4 e1f1 h4e4
DKcJQ|1411|pin|6k1/p4rp1/1p1N3p/2q5/8/P2Q1b1P/1P4P1/3R2K1 w - -|d3d4 f3d1 d4c5 b6c5
K49Hc|1412|pin|8/pp6/2n4R/2k1p3/6P1/1P6/PP1KBr2/8 w - -|g4g5 c6d4 d2e1 f2e2
lp9pH|1412|trade|3r4/ppr1kp2/5p2/8/8/4B1P1/PPbR1P1P/1K1R4 w - -|b1a1 c2d1 d2d8 e7d8
wky8F|1412|lure|8/5p2/1k4p1/p1r4p/3K1P1P/R5P1/8/8 b - -|b6b5 a3a5 b5a5 d4c5
EnfwI|1414|lure|1rq3k1/R4p1p/6p1/3PQ3/4B3/2p4b/5P1K/8 b - -|h3d7 a7d7 c8d7 e5b8
hdpej|1415|fork|rnbqkr2/pp2p1bN/3p2p1/3Q3p/7P/8/PP3PP1/RNB2RK1 b q -|f8f5 d5g8 e8d7 g8g7
4IpY9|1416|mates|8/pp2Q3/1kp2p2/8/KP2p3/2q5/P7/8 b - -|e4e3 e7d8 b6a6 d8a5
4cVa9|1416|fork|r2qk1nr/pppb1ppp/8/8/8/2PQPN2/P4PPP/R1B1K2R b KQkq -|d7a4 d3e4 g8e7 e4a4
A3nZI|1416|pin|6k1/pp2prb1/2p1B1Q1/4q1P1/2p4p/P1P5/5r1P/2R3KR b - -|f2f1 c1f1 e5e3 g1g2
qXCJe|1416|pin|8/2pn4/pp6/1Rb3k1/4PRPn/6KP/2P5/8 w - -|b5b1 c5d6 b1d1 d6f4
CL88j|1418|skewer|r1b1r1k1/1ppn1pp1/p2b1n1p/7q/3QP2B/2N2P2/PPP1N1PP/1K1R1B1R w - -|h4f2 d6c5 d4d2 c5f2
dbpra|1418|trade|4r1k1/5npp/2N2p2/7P/1p4P1/pQ3P2/PP6/1K1Rq3 b - -|e8e3 d1e1 e3e1 b1c2
Czb2d|1420|mates|6rk/pQ4pp/4pp2/2b5/5P2/1P4RP/Pq3rP1/3R3K b - -|f2f4 b7g7 g8g7 d1d8 c5f8 d8f8 g7g8 g3g8
6YTa7|1421|mates|6rk/p3B1pp/2p2b2/q3pP1Q/2P5/6R1/P2r1PPP/R5K1 b - -|f6e7 h5h7 h8h7 g3h3 e7h4 h3h4
hlviD|1421|lure|2k4r/1p1r2p1/2p2p2/2q4p/2P5/3P3Q/P5PP/1R3R1K b - -|c8c7 b1b7 c7b7 h3d7
E72CR|1423|plan|5r1k/pR5p/6pN/2p5/2b3P1/5p1P/P5B1/6K1 w - -|g2f1 f3f2 g1g2 c4d5
VMmxa|1423|fork|8/1p2r1pk/p2R3p/4p3/2P1P3/7P/PPB1KPn1/8 w - -|e2f3 g2e1 f3g3 e1c2
WtOs8|1425|mates|r4rk1/1b3pb1/p2p1RB1/2q5/1pN4R/7Q/1PP3PP/7K b - -|g7f6 h4h8 f6h8 h3h7
jwzzR|1426|reveal|r2r3k/p2b2b1/1p4pp/2pPnp2/4p3/BPN1P3/P2NBPPP/R3K2R w KQ -|d2c4 e5c4 e2c4 g7c3
VvAW9|1427|plan|8/5p1k/2p3pp/pP6/P2r4/5P2/6PP/1R4K1 b - -|d4a4 b5b6 a4d4 b6b7
LOKxW|1428|fork|r1b2rk1/p3ppbp/5np1/2qpB3/1p5P/P4P2/NPPQP1P1/2KR1B1R w - -|d2b4 c5e3 c1b1 e3e5
soQgo|1428|lure|r1r3k1/2q2ppp/1p2pnn1/8/1B3P2/1N6/P1P1Q1PP/3R1RK1 b - -|c7c2 d1d8 c8d8 e2c2
Edkv9|1429|mates|2k5/3qpQ2/3p2r1/ppp5/3bPB2/1P1P3r/1PP3P1/1R3R1K w - -|g2h3 d7h3 f4h2 h3g2
UfCa6|1429|fork|r3r1k1/pp2bp2/4b1pp/8/2N2nq1/1Q3NB1/PP3PPP/1BRR2K1 w - -|d1d4 f4e2 g1h1 e2d4
cZ2n0|1429|plan|r7/5pkp/4p1p1/1pB1b3/1P2p2P/3b2P1/P2R1PB1/6K1 b - -|e5c3 d2d3 e4d3 g2a8 d3d2 a8f3
2ILpx|1430|mate|2K5/1P2k3/3q4/8/8/8/8/8 w - -|b7b8q d6d7
bSzyc|1430|reveal|r4rk1/1pp2ppp/2npbq2/p1b1n3/2P5/PP2PN1P/1B2BPP1/RN1Q1RK1 w - -|b1d2 e5f3 e2f3 f6b2
t8f9D|1431|mates|1r6/5Bbk/5n2/p3RPQp/3p2pP/2q2bP1/P1PR3K/8 b - -|b8b1 g5g6 h7h8 e5e8 f6e8 g6h5 g7h6 h5h6
drNBO|1435|fork|8/8/8/4k3/5npB/4Kp2/PP3P2/8 w - -|b2b4 f4g2 e3d3 g2h4
Kzg9t|1436|lure|1rB5/R4pp1/3p1k1p/4pP2/3nP3/5P1P/6P1/6K1 w - -|c8b7 d4b5 a7a6 b8b7
tLzDs|1436|skewer|8/8/p7/r4pk1/3K4/3BNP2/1p5P/8 w - -|d4c3 a5a3 c3b2 a3d3
9XxHt|1438|mates|6r1/p3q1pk/P4pRp/5P2/2p3Q1/6RP/6PK/2r5 b - -|c4c3 g6h6 g7h6 g4g8
W96Za|1438|fork|3r4/1p4kp/2r3p1/1Q3p2/4N2q/P4P1P/1P4P1/5RK1 b - -|f5e4 b5b7 g7h6 b7c6
yKlwl|1438|mates|8/p1pB3k/1b1p1rpp/4q3/2P3p1/P7/2Q4P/4R2K w - -|e1e5 f6f1 h1g2 f1g1
Tltqn|1439|plan|8/8/3p3k/5p2/7p/5P1P/5KP1/8 b - -|f5f4 f2e2 d6d5 e2d3 h6g5 d3d4
lKTxL|1439|lure|2r4k/6p1/p1q4p/1p2Qp2/4p3/P1P1P2P/5PP1/3R2K1 b - -|c6c3 d1d8 c8d8 e5c3
tHHDm|1440|reveal|1k2r3/2r4p/p1Rb2p1/Pp1B1p2/4p3/8/5PPP/2R2K2 b - -|e8c8 c6b6 b8a7 c1c7 c8c7 b6d6
DRaGs|1441|trade|1R6/8/2p4P/8/8/2r2P2/1pk3P1/6K1 b - -|b2b1q b8b1 c2b1 h6h7 c3c1 g1h2
0ZAVd|1442|mates|6r1/1pp2p1k/1p4rp/4pq2/2Q5/2P4P/PP3PP1/3R1RK1 w - -|g2g3 g6g3 f2g3 g8g3 g1h1 f5h3
OjmqF|1442|pin|r2qk1nr/ppp2ppp/1bnp4/1B6/3PP1b1/5N2/PP3PPP/RNBQ1RK1 b kq -|g8e7 d4d5 e8g8 d5c6
mALlk|1442|reveal|r4r1k/1p4p1/2p1b2p/p1P1pn2/3p4/P2Pq1P1/1PQNPRBP/5RK1 w - -|g1h1 f5g3 h2g3 f8f2 f1f2 e3f2
lsFkc|1443|mates|R7/1pQ3pp/5k2/6q1/3p4/1P1P3P/2P2rPK/8 w - -|c7b7 g5f4 h2g1 f2f1
3CijL|1444|mate|r2k4/p4rpp/2Qp1q2/2p5/8/8/4RPPP/1R4K1 b - -|a8c8 e2e8
LJ71w|1444|pin|1r6/p3k2p/4pp2/8/3b1R1B/P7/1r4PP/4R2K b - -|d4e5 e1e5 b2b1 e5e1 b1e1 h4e1
jtkf2|1445|pin|5rk1/1pp3p1/1p1q3p/4R2Q/1n6/3P3P/PPP2PPK/R7 w - -|c2c3 b4d3 a1d1 d6e5 h5e5 d3e5
6QR82|1448|fork|7k/3q3p/2pB2p1/p1P2p2/2Bb2P1/1P3PK1/P1Q3P1/4r3 b - -|f5g4 c2d2 e1e8 d2d4
JbZZm|1448|fork|r1bqk2r/ppp2ppp/5nn1/2bP4/1PB2P2/2N5/P3N1PP/R1BQK2R b KQkq -|c5b4 d1a4 f6d7 a4b4
fta0v|1448|mates|6R1/5p1p/Q3pkp1/5q2/8/P3B3/1Pr2P2/1R1K4 w - -|a6a4 f5d3 e3d2 d3d2
T5cub|1449|lure|1b1r2k1/p4p1p/1p1rb1p1/2pN4/P3BP2/6P1/1P1R2KP/3R4 b - -|e6g4 d5f6 d6f6 d2d8
ijlJ8|1449|mate|6k1/5pp1/p2Q1n2/1p3PKP/1P2r3/5P2/8/8 w - -|d6a6 f6h7
uWOs7|1449|trade|2R1Q3/1p3r1k/6np/pP1p1q2/4p1p1/1P2P2P/1B1P2P1/6K1 b - -|f7g7 b2g7 f5c8 e8c8
XlVjM|1450|mates|4r1k1/5pp1/7p/PQN1qn2/1P3p2/5P2/6PP/6RK w - -|a5a6 f5g3 h2g3 e5h5
c10Gd|1450|fork|2k4r/pp4pp/5p2/2b2b2/P1p5/2B2P2/NPr3PP/R2R3K b - -|h8g8 d1d5 b7b6 d5f5
8GNrH|1451|queen|7k/R7/2pp4/8/P6p/1P3b2/1KP5/8 w - -|a7a5 h4h3 a5f5 h3h2 f5f3 h2h1q
LVAU5|1451|skewer|3k4/8/8/7Q/8/2P5/2q1KPPP/8 w - -|e2f3 c2d1 f3g3 d1h5
cLQgB|1451|plan|r4rk1/p1q2ppp/2pbbn2/2p1N3/Q4P2/2N5/PPPP2PP/R1B2RK1 w - -|a4c6 d6e5 c6c7 e5c7
04tpm|1452|mates|6r1/1bQ1b2p/4kp2/2P4q/5B2/8/P4RPP/6K1 w - -|c7b7 h5d1 f2f1 e7c5 f4e3 c5e3 g1h1 d1f1
5RG1V|1453|fork|r3k2r/ppp2ppp/8/3pn1q1/8/P1NBP1P1/1PP1QP1P/5RK1 b kq -|e8c8 f2f4 g5e7 f4e5
QpGj9|1453|fork|7r/k1q3p1/p2R2Q1/1pp5/5b2/8/PPP5/1K3R2 b - -|c7d6 g6g7 a7b6 g7h8
BGVMW|1454|mates|r1b2rk1/pp3Npp/2n1p3/3pP2B/3P4/4b3/Pq4PP/R2Q1R1K b - -|e3d4 f7h6 g7h6 d1g4 g8h8 f1f8
ZxJLy|1454|fork|r1bq1rk1/p3b1pp/2p5/8/2n2p2/5B2/PPPP2PP/RNBQ1RK1 w - -|f3c6 d8b6 d2d4 b6c6
y67X1|1455|skewer|3q1rk1/1p3pp1/p2p1b1p/2nP4/4P1B1/N7/PP1Q1PPP/2R3K1 w - -|g4f3 f6g5 d2c2 g5c1
0csTs|1456|lure|r4bk1/1R2np1p/P2p2p1/2q1p3/4P3/RQ3PNP/2r3PK/5B2 w - -|b7b8 a8b8 b3b8 c5a3
JUztV|1456|pin|1k1r2r1/pPp2p2/6np/4p3/1P2P2q/N1P3R1/P3B2P/R4QK1 w - -|g3g4 g6f4 g1h1 g8g4
UcTla|1456|free|8/1r4pk/5N2/2K5/8/8/7p/1R6 b - -|g7f6 b1b7 h7g6 b7b1 g6f5 b1h1
RVTgP|1457|reveal|1knN2R1/p3p3/P2p2p1/1p1P4/5P2/1P1r4/1K6/8 b - -|d3d5 d8c6 b8c7 g8c8
qdCS6|1457|plan|2r1kbnr/pp1npqp1/5p2/3N1b2/5B1p/5N2/PPPQBPPP/2KR3R w k -|d2a5 c8c2 c1b1 c2c5 b1a1 c5a5
9q5S7|1458|queen|7K/5k1P/1P6/1r6/8/8/8/8 b - -|f7e8 h8g7 b5b6 h7h8q
FWrrn|1458|plan|3qk2r/3p1p2/p2Bp1R1/1p1nP3/7r/1R1Q3N/P1P2P1K/8 b k -|h4h3 d3h3 h8h3 b3h3 f7g6 h3h8 e8f7 h8d8
UWqK5|1459|reveal|8/4p1kp/4B1p1/2pPp3/P3P1P1/8/5r2/1rBK3R b - -|f2a2 d5d6 e7d6 e6a2
a1aMM|1460|reveal|4r3/8/pp1k4/3pbRp1/2p3Pr/2P4P/PP1K2B1/4R3 w - -|f5g5 e5f4 d2d1 e8e1 d1e1 f4g5
4S8rN|1461|lure|1k5r/2pKR3/P1Pp1p2/1p2p1b1/8/8/5P2/8 b - -|h8c8 a6a7 b8a7 d7c8 a7b6 e7c7
Nz2gZ|1461|plan|1r5k/3b3p/p2p1q2/1p1P3p/2r2N2/2P1Q1P1/1R5P/4R2K b - -|b8e8 e3e8 d7e8 e1e8 h8g7 f4h5 g7g6 h5f6
Xs23K|1461|queen|8/1R6/Pp3rk1/2p3p1/4n3/2b1PN1P/6K1/8 b - -|b6b5 a6a7 f6a6 b7b6 a6b6 a7a8q
anGo4|1464|lure|4r1k1/pp1n1ppb/5n2/3p2BP/3N4/q1N2P2/2PQ4/3K1B1R w - -|f1b5 a3a1 d2c1 a1c3
QMXR9|1465|mates|4rnk1/5p2/p2r4/1ppp3R/6P1/P1P1qPK1/1PQ3P1/7R b - -|d6f6 h5h8 g8g7 h1h7 f8h7 c2h7
ArgFc|1466|pin|4rk2/p5q1/1p2P3/3pb1p1/8/P4Q1P/1P3PP1/4R1K1 b - -|g7f6 e1e5 f6f3 g2f3
LrqXB|1466|reveal|r2q1k1r/5pp1/p3p1b1/3pP1b1/Q2B2P1/P1N2P2/1P6/3R1RK1 b - -|g5f4 d4c5 f8g8 a4f4
VhdvY|1466|plan|8/p1k1qr2/1p2QbR1/2pPp3/2P5/8/PP3PPP/6K1 w - -|g6f6 e7f6 e6f6 f7f6
kdj88|1466|mates|8/7p/3Pk1p1/5b1P/1B3R1K/P1Pr4/8/8 w - -|h5g6 d3h3 h4g5 h7h6
0zerT|1467|reveal|3R4/6p1/4kp1p/1p6/n2B4/P4PKP/6P1/3r4 b - -|e6e7 d4f6 e7f6 d8d1
RtIm9|1468|queen|R7/P4pk1/6p1/8/1np5/2Nb4/1P2N1r1/K7 b - -|d3e2 a8g8 g7g8 a7a8q g8g7 a8g2
d8MTp|1468|free|6k1/6pp/p7/1P6/1P1B4/2P4P/6rr/R4K2 b - -|h2h1 f1g2 h1a1 b5b6
h3zaI|1468|free|r1b2r1k/5pp1/2p4p/ppb1p3/P3PN2/1B1P4/1PP3PP/R4R1K w - -|f4g6 f7g6 f1f8 c5f8
1VHvl|1470|lure|6k1/1p4p1/6K1/pP6/P2rPR2/8/8/8 w - -|f4f7 d4d6 g6f5 g8f7
qyyVL|1470|reveal|2kr1b1r/pp3pp1/2p2n2/4q2p/P5b1/2P4P/1P1NBPP1/R1BQR1K1 b - -|f8d6 e2g4 h5g4 e1e5
WXh5Y|1471|trade|7r/p3r1k1/1pp3q1/3pb1PR/6Q1/4B3/PPPR4/1K6 w - -|d2h2 e5h2 h5h8 g7h8
ODKOP|1472|trade|rnbq1rk1/pp3pb1/2p5/3p2pN/3N4/4P1Pp/PPP2PBP/R2Q1RK1 w - -|h5g7 h3g2 g1g2 g8g7
eSOYA|1472|mates|5rk1/pb2nqbp/1p1B2p1/8/8/2NP2N1/PPP1Q1PP/R5K1 w - -|e2e7 f7f2 g1h1 f2g2
6sd82|1474|plan|3R4/P4k1p/8/1P6/2r3P1/8/r7/4K3 w - -|a7a8q c4c1 d8d1 c1d1 e1d1 a2a8
fqyU2|1474|reveal|3r4/pp2q1kp/6p1/2P5/4N3/2Pn4/PP2Q1PP/5RK1 w - -|f1d1 d3f4 e2f1 d8d1 f1d1 e7e4
KR1VG|1475|free|4R3/1p1q1ppk/2p3p1/8/4QnPP/P1Nr1P2/1P6/5K2 b - -|d3d2 e4f4 d7e8 f4d2
UQiLv|1476|fork|8/Q5kp/1p2Pnpq/8/8/7P/PP4P1/7K b - -|g7g8 a7f7 g8h8 f7f6
p6Czv|1476|skewer|8/5k1Q/b3p3/1p1p1r2/1P2nP2/P5PK/1q5P/3R4 b - -|f7f6 h7h8 f6g6 h8b2
ACcMe|1478|reveal|3rr2k/p4pp1/2pq3p/2R5/2PNP3/8/P2Q2PP/5RK1 w - -|d4b3 d6c5 b3c5 d8d2
PN2h1|1478|trade|r4r1k/4n1pp/1p6/p1p5/q1BRP3/4Q3/1PP3PP/1K1R4 w - -|c4b3 c5d4 b3a4 d4e3
hjbbw|1478|mate|2k5/p4p1p/2pBp3/P1NpP3/2bP2r1/4KN2/1r4PP/2R5 w - -|g2g3 b2e2
FtyI9|1480|fork|3R4/pp3kpp/2p1q3/2b1p1Q1/2P1P3/1PN1Nr1b/P4P1P/7K b - -|c5e3 g5h5 e6g6 h5f3
RxZOH|1480|pin|3r1r1k/p1p3p1/1bp4p/5p2/2Q3q1/4P3/PPP1NPPP/3R1RK1 w - -|e2f4 d8d1 h2h3 d1f1 c4f1 g4g5
c7nOD|1480|mate|2rq3Q/6Q1/p2pk1p1/1p2p3/2n3P1/8/PPP5/2K2R2 b - -|d8h8 g7f7
hSmr3|1480|lure|8/8/8/5kpr/8/5p2/7B/6KR w - -|h2c7 f3f2 g1f2 h5h1
jkGkL|1480|reveal|3q1r1k/6pp/1N6/4p3/3n4/8/1Q3PPP/3R2K1 w - -|b6c4 d4f3 g2f3 d8d1
oNF1I|1480|trade|2k4r/pp3ppp/2nbb3/2pr3q/2B5/1Q3N1P/PP3PP1/R1B2RK1 b - -|c6e5 c4d5 e6d5 b3d5 e5f3 d5f3 h5f3 g2f3
mSlnK|1481|mate|r2q1r2/p2k1p2/2p5/8/5Q2/6P1/PP3PK1/3R4 b - -|d7e7 f4e5
1ytmD|1482|mate|r2q1b1r/3bk3/4p1Qp/1p1pP1N1/p1nP4/2P3P1/P4P1P/1RB2RK1 b - -|d8e8 g6f6
Qqmsg|1482|free|3r3r/Q3nk1p/2p1Bpq1/2N1n3/4p3/6P1/PPP4P/5RK1 b - -|f7g7 a7e7 g7h6 f1f6 h8e8 f6g6
TOABW|1482|mates|8/p6k/2p2b2/8/2q1ppbn/2B2N2/PP3KP1/3Q2N1 w - -|c3f6 e4e3 f2e1 h4g2
fXQzT|1482|mates|r2q3k/ppp2Qpp/2p5/4P3/3P1p1n/P1P4b/5PP1/R1B2RK1 w - -|g2h3 d8g5 g1h1 g5g2
mEnHy|1482|queen|2r2rk1/5p2/p3p2P/8/1Q1PpqP1/8/PP4K1/3B3R b - -|c8c1 h6h7 g8g7 b4f8 g7f8 h7h8q
p8y2B|1482|plan|8/R4Rbk/3p2q1/4p1pp/8/8/PP4P1/6K1 b - -|h7g8 f7g7 g6g7 a7g7 g8g7 a2a4
RJxKL|1483|plan|8/4k3/7p/p4Pp1/P1pP4/2P3K1/1P6/8 w - -|g3g4 e7f6 d4d5 f6e5 d5d6 e5d6
iS8pu|1483|trade|5r1k/7p/B5p1/3pbq2/4nP2/PP2B2P/6P1/2R2RK1 b - -|e4g3 f4e5 g3f1 c1f1 f5e5 f1f8
FoBiK|1484|mates|5rk1/1pQ2qb1/3p4/P2P4/1P1pB3/3N4/6pP/2R4K w - -|h1g1 f7f1 c1f1 g2f1q
O18nS|1486|pin|4B3/6k1/7p/4p3/P2bP3/3r4/7R/2K5 w - -|h2d2 d4e3 c1c2 d3d2
VS1nY|1486|mates|8/6pp/5b2/1B1KR1kn/8/8/8/8 b - -|g5g6 b5e8 g6h6 e5h5
VzAtt|1488|mates|r2qrnk1/1p4pp/1np1bp2/3p2N1/3P4/1PNQP1P1/2B2RPP/5RK1 b - -|f6g5 f2f8 e8f8 d3h7
YE3Gu|1488|plan|rnb1k2r/ppp3pp/3qpn2/3p2N1/3Pp3/2P5/PP2BPPP/RN1QK2R b KQkq -|h7h6 e2h5 g7g6 h5g6 e8d7 g5f7
FVfdo|1489|pin|8/2b2k2/pp2r1p1/2p5/3pB1R1/1P1P3P/P1P3K1/8 b - -|c7d8 e4d5 f7g7 d5e6
kG8YL|1489|mates|1k1rr3/ppp2pp1/4p1bp/n2q4/1b1P2P1/4QNBP/PPP1BP2/K2R3R w - -|c2c3 a5b3 a2b3 d5a5
l5otQ|1490|queen|2k3r1/ppp2pPp/8/8/8/2Rb4/PP2rP1P/2RK4 b - -|e2f2 c3c7 c8b8 c7c8 g8c8 c1c8 b8c8 g7g8q
82LEd|1491|lure|2b5/r4p1p/p4kp1/1p6/2pN2P1/2P4P/PP3KP1/4R3 b - -|a7e7 g4g5 f6g5 e1e7
aCl1V|1491|mates|1rb2rk1/4b3/pq2ppBR/3p4/2pP4/P1P2NP1/1P1Q1PP1/2K5 b - -|e7a3 h6h8 g8h8 d2h6 h8g8 h6h7
lksQX|1491|mates|8/p5pk/1p1R3p/2q2p2/4Q3/5N1P/PPr2PP1/6K1 w - -|e4d3 c5f2 g1h2 f2g2
wFnsK|1491|pin|rq2k1nr/p2p1ppp/b7/1NpP4/2B5/3N1P2/PP3KPP/4Q2R b kq -|g8e7 d5d6 e8g8 d6e7
BcbAs|1493|pin|1Q1B1bk1/5p2/p1q4p/6p1/8/2p2P1P/P4PK1/8 b - -|c3c2 d8e7 g8h7 b8f8 c6e6 e7a3
FxGbj|1493|fork|r3kb1r/2p1qppp/p2p1n2/1p6/3nP3/1BQ4P/PP3PP1/RNB2RK1 b kq -|d4b3 c3c6 e7d7 c6a8
wKWHX|1494|lure|8/5p1k/pB4pp/P3b3/8/1P3Q1P/3q1KP1/8 w - -|f3e2 e5g3 f2g3 d2e2
ue7hp|1495|lure|5rk1/2p2ppp/r3pn2/1q1N4/1bRP4/p2Q2P1/4PPNP/B1R3K1 b - -|e6d5 c4b4 b5b4 d3a6
BHGQC|1496|reveal|1r1q1rk1/ppp1bpp1/2b4p/4N3/8/3P3P/PP3PP1/R1BQR1K1 b - -|d8d5 e5c6 d5c6 e1e7
SNSI4|1496|fork|1k1rr3/1pp5/p3p1pn/P3Pp1p/2RN1P2/2P1P1P1/1P4P1/4K2R w K -|c4b4 c7c5 b4b6 c5d4
eeWTT|1496|plan|6k1/5pp1/3bp2p/1p1p4/p2P4/PqB1QPP1/1P3PKP/8 w - -|e3d3 b5b4 a3b4 d6b4
lBPAp|1496|plan|r1bq4/pp2nr1k/4p1p1/2pp2Q1/3nP3/P1NP4/BPP2PP1/2K4R b - -|h7g8 g5h6 f7h7 h6h7
Ilev3|1497|plan|r1b1r1k1/pp1n1pbp/6p1/q7/3p4/B3P1P1/P3NPBP/R1Q1R1K1 w - -|e2d4 g7d4 e3d4 e8e1 c1e1 a5a3
J8nMZ|1497|fork|8/6nk/4P1p1/3r4/1Qp2P2/6Pq/1P5P/4R1K1 b - -|g7f5 b4b7 f5g7 b7d5
Nag2U|1497|mates|2r2rk1/pp1b1p2/1qn1p1p1/3pP3/3P1bN1/1P3N2/P2QBPK1/R6R b - -|f4d2 g4f6 g8g7 h1h7
YPpJJ|1498|mates|3N2k1/ppp3p1/3b4/3p3q/6n1/2N3P1/PPP1Q1K1/R1B2R2 w - -|d8e6 h5h2 g2f3 h2g3
kMKME|1498|mate|5b1r/1ppk1ppp/8/8/Q3n1q1/2P5/PP1N1P1P/R1Br1R1K b - -|d7c8 a4e8
heSct|1499|mates|r1br3k/pp2nppB/4p3/2n1P2Q/2Pq1P2/7R/P2B2PP/R6K b - -|d4a1 h7b1 h8g8 h5h8
iiUuY|1499|skewer|5r1r/Q2nkp2/2ppq3/5R2/2P1P1Pp/3P3P/6BK/1R6 w - -|a7b7 f8b8 b7a7 b8b1
wyCKs|1499|mate|1k1r4/pp1b1p2/2p2p1p/n7/1P1P4/P1N1q1bP/2QN2B1/R4K1R w - -|c3d1 e3e1
MbPck|1500|mates|rn1b1k1r/1N4pp/2n5/4B3/b1B1P3/8/2P3PP/2K2R2 b - -|f8e7 f1f7 e7e8 b7d6
ox3p9|1500|reveal|5rk1/pppb1q1p/3p1BpQ/3P1B2/2P5/1P4P1/P6P/5RK1 b - -|f7f6 f5e6 d7e6 f1f6
PFZmz|1501|mate|5Q2/1p1q2Bp/p3kpp1/2Pp1b2/3P4/5P1P/P5P1/6K1 b - -|d7f7 f8d6
zxCNN|1501|pin|r1b1k2r/p1p1qppp/2p5/8/2PP4/P4N2/1P3PPP/R2QK2R w KQkq -|f3e5 f7f6 e1g1 f6e5
F6VCf|1505|mates|8/1p4n1/2pp3r/1p2pPkP/6p1/3P2N1/PPPK4/7R b - -|g7f5 g3e4 g5f4 h1f1
JCiMl|1505|trade|r2q1rk1/p3pp1p/6p1/8/2bb4/4P1P1/P4PBP/R2QR1K1 w - -|g2a8 d4a1 d1d8 f8d8 e1a1 d8a8
xEKQB|1505|pin|3rr1k1/1pp3q1/pb3R1p/1b1pP1pQ/1P1P4/6B1/2P2PPP/R5K1 b - -|g8h7 f6f7 e8e7 f7g7
IXFkG|1507|pin|R2r2k1/1Bp2ppp/4bq2/4p3/8/2P1Q1P1/3rPP1P/2R3K1 b - -|e6g4 e3d2 d8a8 b7a8
zxONz|1507|mate|2kr3r/2p1np2/4p1pp/8/R3bQPP/KPP1R3/4qP1B/8 b - -|e2b5 f4c7
IwpX9|1508|fork|6k1/pp1Q1p1p/2n3p1/6r1/8/1P5P/P3q1P1/1B4RK b - -|c6e5 d7d8 g8g7 d8g5
Jr4jS|1508|fork|r1bN1k2/ppp4p/n4bp1/8/2P5/8/P3RPPP/4R2K b - -|f6d8 e2e8 f8f7 e8d8 a8b8 e1e8
MM3WY|1509|lure|8/6R1/1p1k3p/2r2p2/2PKpP2/6P1/7P/8 b - -|b6b5 g7g6 d6e7 d4c5
vW0lv|1509|pin|r5k1/pbp3pp/1p3p2/2q4r/8/P1PnB1QP/2B3P1/1R3RK1 b - -|c5d5 c2b3 g8h8 b3d5
QGa2F|1511|mates|3Q4/4r1kp/8/4r3/5p2/4p2P/1q3P2/3RR1K1 w - -|f2e3 e5g5 g1f1 b2g2
dOJI9|1512|mates|1k1r3r/p1pqbpp1/P1n3b1/3n4/1p1Pp1P1/1N2BP2/1P2Q1BN/R4RK1 b - -|d5e3 e2b5 b8a8 b5b7
Chv08|1513|lure|r2q1r1k/pp3p1p/4bp2/1B1N4/1PP1Q3/8/P4PPP/R5K1 b - -|f6f5 e4e5 f7f6 e5e6
JfcJt|1514|reveal|rk5r/1pp3pp/p3Qn2/q4p2/3Bp3/P1P3P1/5P1P/3R1BK1 b - -|a5d5 d4a7 b8a7 d1d5 f6d5 e6d5
LzpdG|1514|plan|2r4k/pp4rp/4p3/3pP2Q/Bn1P1q2/8/PP3P2/1K4RR b - -|f4d4 g1g7 d4e4 b1a1 e4h1 h5h1
pliFB|1514|pin|3r1b2/2q2kp1/p4p1p/R1P1pN2/4P3/P3QP1P/6P1/6K1 w - -|a5a6 f8c5 g1h2 c5e3
1U6yZ|1515|mates|r7/1R2Q3/k1pp2q1/p2P4/1nP1N3/8/1P3r2/1K2R3 w - -|e7c7 g6e4 e1e4 f2f1 e4e1 f1e1
gHkn7|1515|fork|r1b3k1/p3q1bp/1pn3p1/2p5/1P2p3/P1P1P3/3NB1PP/R2QN1K1 b - -|g7c3 d1b3 c8e6 b3c3
8bGHP|1516|fork|r1bqk2r/1p2bp1p/p3p1p1/3PP3/5n2/2N2N2/PP2BPPP/2RQK2R b Kkq -|e6d5 d1a4 b7b5 a4f4
blDfa|1516|skewer|8/8/R4Rp1/7k/1P2pP2/P5K1/3r1P2/3r4 w - -|f6g6 d1g1 g3h3 g1g6 a6a5 h5h6
XN3I3|1517|lure|r1r3k1/5p1p/6pb/q2p1b2/p2P4/2P4P/RQ1N1PPN/4R1K1 b - -|a5c3 e1e8 c8e8 b2c3
XRtMd|1517|mates|r1b3kr/ppN1Qpbp/3P2p1/6B1/4K3/4PN2/P1q2PPP/5B1R w - -|e4f4 c2f5 f4g3 f5g4
soQGo|1517|skewer|7r/2Q1kp2/1p2p3/3bp3/8/6q1/P1P3PP/3R3K b - -|e7f8 c7d8 f8g7 d8h8 g7h8 h2g3
PyztT|1518|mate|1k1r4/1pp5/p7/7p/1b2rNb1/1PnB1N2/2P2RP1/2K2R2 w - -|d3e4 b4a3
w7ZcH|1518|reveal|r4rk1/pQp2ppp/3b2q1/5n2/8/2P2B2/P4PPP/R1B2RK1 w - -|b7a6 d6h2 g1h2 g6a6
qMzzS|1519|plan|7k/8/2p5/p3nNR1/6P1/7P/6K1/r7 b - -|a5a4 g5h5 h8g8 f5e7 g8f7 h5e5
xisSX|1520|mates|5r1k/pb4pp/2q5/2p5/N1Q5/1P1P4/P1P3PP/R6K w - -|a1g1 c6g2 g1g2 f8f1
vDUNx|1522|fork|r4rk1/1bpn1pbp/1p1p2p1/p4Nq1/P2P4/2PB4/1P1N2PP/R1BQ1RK1 w - -|f5g3 g5e3 g1h1 e3d3
68nXm|1524|plan|7k/p5b1/1p6/2nPn1Qp/8/2q2B2/P1P2R2/5K2 b - -|c3d4 g5h5 h8g8 h5e8
Q4M0m|1526|plan|r4rk1/pbppbppp/1p6/4P3/2NP1q2/1QP5/PP2BPPP/R4RK1 w - -|g2g3 f4e4 f2f3 e4e2 a1e1 e2d3
1Ypad|1527|free|1r2r1k1/p4p1p/3Q4/3p4/2pq4/P5P1/2P3KP/4RR2 b - -|e8e1 d6b8 g8g7 f1e1 d4d2 g2f1
XqGN3|1527|pin|6k1/r5p1/5B1p/3p4/2p5/2RbPPQ1/rq4PP/2R3K1 w - -|f6d4 a2a1 h2h3 a1c1 c3c1 b2c1
VC0YI|1528|reveal|1rq5/6k1/5p2/5np1/1p1P2Q1/6P1/P2B1PK1/7R w - -|d2g5 f5e3 g5e3 c8g4
R2CdB|1529|fork|r1bq1rk1/p2p1pp1/2p2n1p/4p3/4P3/2PB4/PBP2PPP/R2Q1RK1 w - -|f2f4 d8b6 g1h1 b6b2
ryg9p|1529|trade|r1b1r2k/4Npbp/p2q1np1/2pP2B1/2n5/2N5/PP2QPPP/3RR1K1 w - -|e7c8 e8e2 c8d6 e2e1 d1e1 c4d6
kVop3|1530|lure|8/2N2k1P/1p3b2/8/2K5/p7/P7/8 b - -|f7g7 c7e8 g7h7 e8f6
35Nm4|1532|plan|2k2r2/pbpqn1Q1/1p2pr2/3p4/3P4/3B4/PRPN1PPP/5RK1 w - -|d2f3 f6f3 g2f3 f8g8
HSxGQ|1533|pin|Q1b3k1/4qpp1/2p2b1p/1pPp4/1P6/3NPBP1/5PP1/6K1 b - -|e7c7 f3g4 c7b7 a8c8 b7c8 g4c8
lEG0U|1534|reveal|4r1k1/2p2r2/p2p3R/1p1Pbq2/5pN1/P1P2Pp1/1P2Q1P1/4R1K1 w - -|e2e4 e5d4 c3d4 e8e4
yn1U8|1534|lure|4r1k1/1R4Np/p4n2/1p1n4/3B2P1/P7/3K3P/8 b - -|e8e7 b7e7 d5e7 d4f6
rZ7Ye|1535|mates|r2q3k/ppp2Qpp/2np1R2/3B4/3P3r/2P5/PP4PP/4R1K1 b - -|g7f6 e1e8 d8e8 f7f6
Xnt8o|1536|fork|8/2q3k1/7p/1npb4/1p1bN1Q1/7P/1P4P1/R6K b - -|g7h7 g4f5 h7g7 f5d5
bm2Oc|1536|fork|r2q1rk1/p3bpp1/2p2n1p/4p3/2B1P1b1/2N2Q2/PPP3PP/R1B1R1K1 w - -|f3g3 d8d4 g1h1 d4c4
2ULQo|1537|reveal|r4rk1/ppp2ppp/6n1/3N1Q2/8/4q3/PPP3P1/3R1R1K b - -|e3c5 d5f6 g7f6 f5c5
OhLX6|1537|plan|8/p4p2/1p1p1kp1/1P1P3p/P3PK1P/6P1/8/8 b - -|f6e7 f4g5 e7e8 g5f6 e8f8 e4e5
G1WAu|1538|mates|5r2/2p5/k1Pp3p/p2N4/5R2/7P/2r5/1R5K b - -|f8f4 d5c7 a6a7 b1b7
DC8Jf|1539|queen|8/8/8/p1p3K1/2P2p1P/1k6/6P1/8 b - -|b3c4 h4h5 c4d3 h5h6 c5c4 h6h7 c4c3 h7h8q
Drkzv|1539|pin|r7/pp1q1ppk/2p4p/8/1bPPr1P1/1P1QB2P/2R1KP2/7R b - -|a8e8 f2f3 f7f5 f3e4 f5e4 d3d1
Eh6f4|1539|mates|r3kbnr/1p3ppp/p1qp4/4N1B1/3QP1b1/2N5/PPP2PPP/2KR3R b kq -|d6e5 d4d8 a8d8 d1d8
gD3g8|1539|reveal|6k1/7p/5bp1/8/8/7b/5B2/2rBR1K1 b - -|f6c3 d1b3 g8g7 e1c1
Spl4n|1540|pin|r1b2rk1/1p1pq1p1/p3p2p/4n2Q/8/1BN4R/PPP2P1P/2K4R b - -|f8f5 h5f5 e7g5 f5g5
qvqZu|1540|free|8/3R1r2/1PK5/8/8/6pk/8/8 b - -|g3g2 d7f7 g2g1q f7h7 h3g3 h7g7 g3f2 g7g1
NuATy|1542|plan|rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N3P1/PP2PPBP/R1BQK1NR b KQkq -|f8b4 d1a4 b8c6 g2c6 b7c6 a4b4
jL0xS|1542|plan|1b6/3P3p/p2q2pk/5p2/6n1/2QP4/PP4PP/1R3R1K w - -|g2g3 d6d5 h1g1 b8a7 d3d4 a7d4
TUFk5|1545|fork|5r1k/1p4q1/1r2b2p/p3P3/P2NpPPQ/3p3P/1P6/1R4RK b - -|f8f4 h4d8 g7f8 d8b6
lyf3Y|1545|mates|5rk1/p4Bpp/1p6/2p1p3/5b2/P2R4/1PP2P1q/5K1Q b - -|f8f7 d3d8 f7f8 h1d5 g8h8 d8f8
6DkES|1546|lure|2r3k1/pp1rq2p/n4pp1/4P3/1Pb1p3/P3P1BP/4QPP1/2RR2K1 w - -|c1c4 d7d1 e2d1 c8c4 d1d5 e7f7
BhCMc|1546|plan|8/p6p/4rk1p/3Q4/8/2P1qNK1/PP4PP/8 b - -|e6e5 d5e5 e3e5 f3e5
Dffwd|1546|mates|5k2/pp2r3/8/3pQ3/3P4/2P3pP/PP3qP1/6RK w - -|e5d5 f2g1 h1g1 e7e1
F7Xq5|1546|lure|8/8/1bp2n2/3k4/1P3Kp1/4P3/5P2/2R5 b - -|f6e4 c1d1 d5c4 f4e4
G8qIH|1547|mates|3b1rk1/pp1q1rpp/3ppn1B/8/3NP3/5RQ1/PPP3PP/5RK1 b - -|f6e4 g3g7 f7g7 f3f8
WUqVj|1547|trade|r3k2r/pppq1ppp/3b1n2/3pN3/6b1/4P3/PPPNBPPP/R1BQ1RK1 b kq -|g4e2 e5d7 e2d1 d7f6 g7f6 f1d1
kFZ7G|1547|mate|2kr3b/pp2n3/6p1/1q4N1/4pQ2/3P4/PP2NPP1/1K1R4 w - -|g5e4 b5b2
PeO8Q|1548|reveal|r5k1/4qpp1/p3pb1p/8/4R1NP/6Q1/1PPr1PP1/4R1K1 b - -|f6h4 g4h6 g8h7 e4h4
uHa5z|1548|fork|1r1q1rk1/3b1pbp/2np4/1B1NpP2/P7/2P5/1P3PPP/R2Q1RK1 b - -|c6e7 f5f6 e7d5 f6g7
uLr0f|1549|plan|8/8/1p4P1/4p3/1k2P2P/p1rp1P2/Q3K3/8 w - -|e2f1 c3c1 f1g2 c1c2 a2c2 d3c2
H7v9a|1550|reveal|r4rk1/2qb2pp/p7/1p1pb3/1P4n1/P3B3/R1B1QPP1/1NR4K b - -|e5b2 c2h7 g8h7 c1c7
aOvZ5|1551|mate|2k5/p6N/1p2p1p1/8/3P3P/P4b1n/P6r/R1B2K2 w - -|h7g5 h2h1
5fBSy|1553|plan|3r2k1/3r2Rp/8/1p6/4p3/1P1p3P/PQq2PP1/3R2K1 b - -|d7g7 b2c2 d3c2 d1d8 g8f7 d8c8 c2c1q c8c1
G1ImK|1553|trade|rnb1kb1r/ppp1qppp/3p1n2/4P3/3Q4/5N2/PPP1BPPP/RNB1K2R b KQkq -|b8c6 e5f6 c6d4 f6e7
VBebz|1553|reveal|r1r5/2b2NkP/8/1n4p1/p3bB2/3p2KR/PP5P/2R2B2 w - -|f7g5 c7f4 g3f4 c8c1
Johvt|1554|reveal|rnbqk2r/1p2bppp/p2p1n2/2pNp3/2P1P3/3P1N2/PP3PPP/R1BQKB1R w KQkq -|c1g5 f6d5 c4d5 e7g5
3Ab1p|1555|queen|8/2R5/6p1/1k6/3n1PP1/5K2/2p5/8 w - -|f3e4 d4c6 e4d5 c2c1q
jzwJ4|1555|mate|2Q5/p3kp2/1qB1pp2/4n3/7P/1rP3P1/5P2/3R2K1 b - -|e5c6 d1d7
tKEQr|1555|fork|8/ppp2k2/3p1P2/2q4p/2P3b1/4R1N1/PP5K/4R3 b - -|f7f6 g3e4 f6g6 e4c5
87q4E|1556|queen|7R/8/8/P3k3/1P2r1PK/4p2P/8/8 w - -|h8c8 e3e2 c8c1 e2e1q c1e1 e4e1
nz40M|1556|lure|3n1r2/2pq3k/p5pp/1p1PRp2/1P1Q4/2PB2PP/P5PK/8 w - -|c3c4 d8c6 d4c5 c6e5
U8YKX|1557|mates|7k/ppp2rpp/2n5/4r3/2Q3Pq/1B5P/PPP4K/R7 w - -|c4f7 e5e2 h2g1 h4g3 g1f1 g3g2
rOnsI|1557|skewer|2kr3r/Qpp2ppp/4p3/8/6q1/2PPP3/PP1K4/R3R3 b - -|g4e4 a7a8 c8d7 a8d8 d7d8 d3e4
5okxN|1559|fork|8/8/8/1R3pp1/2N1knp1/2P2r2/PP6/6K1 b - -|g4g3 c4d2 e4e3 d2f3 e3f3 b5f5
Lso1l|1559|mates|2rq1nr1/pp2bkpQ/5p1p/1bpp1B2/3PpN1B/2P1P2P/PP3PP1/R4RK1 b - -|f8h7 f5g6 f7f8 f4e6
FkmnM|1560|queen|8/8/8/P3R1K1/6P1/r4k2/4p3/8 w - -|g5h6 a3e3 e5e3 f3e3 a5a6 e2e1q
Uk1tl|1560|mates|7k/3r2bp/p1q2p2/1p2pQ2/8/P1NrB3/1P3PPP/R1R3K1 w - -|c3e4 c6c1 a1c1 d3d1 c1d1 d7d1
zi3UH|1560|mates|8/5k2/p3r3/4p1Q1/8/P3P1P1/1P1RK1q1/8 w - -|e2d1 g2f1 d1c2 e6c6 c2b3 f1c4
Lr6ZW|1561|reveal|r2q1rk1/1pp2ppp/p1nb4/3p4/3P2b1/P1PQBN2/2P1BPPP/R4RK1 b - -|b7b5 f3g5 g7g6 e2g4
rpJWh|1561|mates|r4rk1/1p3ppp/p7/3NP3/3n3R/8/PP5P/6RK b - -|d4f3 d5f6 g8h8 h4h7
062EJ|1562|lure|7r/B4pp1/B4n2/3k3p/8/8/b4PPP/4R1K1 b - -|a2c4 e1d1 d5c6 a6c4
7cw5G|1562|plan|r2qkb1r/pp1b1ppp/2n2n2/4p3/Q1B5/2N1P3/PP2NPPP/R1B1K2R w KQkq -|a4b3 c6a5 c4f7 e8e7 b3d1 e7f7
JueLQ|1562|fork|r1b1k2r/p3qpbp/2p3p1/8/2B5/4B3/PPP2PPP/R2QK2R w KQkq -|d1f3 e7b4 c2c3 b4c4
3vUWT|1563|fork|4rr2/pp3pk1/2pp1Rn1/4n3/3PP3/PB4P1/1PP3P1/5RK1 b - -|e5d7 f6f7 g7h6 f7d7
RID1S|1563|trade|r3k2r/pp1nbpp1/2p5/7q/3PB1b1/P1B3P1/2P1NR1P/R2Q2K1 w kq -|e2f4 g4d1 f4h5 d1h5
jjnFE|1563|fork|r1bqk2r/pppp1ppp/2n5/2b1P3/4P1n1/2N2N2/PPPP2PP/R1BQKB1R w KQkq -|f1b5 g4f2 d1e2 f2h1
DQZLH|1564|fork|1rb1r1k1/5pp1/1bp3qp/4p3/1pQ1Pn1N/1B5P/1PPR1PP1/1N2R1K1 b - -|g6g5 c4f7 g8h7 f7e8 c8e6 e8b8
CCIu1|1566|lure|8/1p4r1/4p1k1/1P1bN3/1P2p3/8/5qPQ/3R3K b - -|g6f6 h2h6 f6e5 h6g7
ld4Fg|1567|queen|Q4bk1/5p2/4bP2/4P1p1/8/4K3/p6P/8 w - -|e3f3 e6d5 a8d5 a2a1q
ueaWw|1567|plan|8/7Q/P2q2p1/2R1r1k1/7p/2P4P/5PP1/6K1 w - -|h7g6 g5g6 c5e5 d6e5
RPzpM|1568|mates|8/4pk1p/3p1p1B/P2P2p1/3bP1B1/5n2/5qPP/2Q4K b - -|f3e1 g4h5 f7g8 c1c8
YMTxO|1569|skewer|rn2k2r/ppR1bppp/4b3/3q4/8/1P1N4/P2NQPPP/4KB1R b Kkq -|e7d6 c7c8 e8e7 c8h8
CAFCZ|1570|plan|3r2k1/Q4ppp/3p2r1/2p1p3/4P3/PP3q2/2P1R1PP/3R2K1 w - -|a7a5 g6g2 e2g2 f3d1
NS6h8|1570|mates|2r3k1/RR3p2/4p2p/p2r2p1/P7/4K1P1/4PP1P/8 w - -|b7b5 c8c3 e3e4 f7f5
ywujz|1570|plan|r2r2k1/pn1P3p/2q1p1p1/1Rp2p2/5P2/B5PP/P3Q2K/3R4 b - -|a7a6 b5b7 c6b7 e2e6
QksOW|1571|mate|5rbk/bp1q2pp/p1p5/4Np2/P2PrB1Q/7P/1P3PP1/3RR1K1 b - -|d7d8 e5g6
R7Q9T|1571|fork|r1bqkb1r/ppp2ppp/5nn1/3P4/2B2P2/2N2N2/PP4PP/R1BQK2R b KQkq -|f8b4 d1a4 c7c6 a4b4 d8e7 b4e7
fnHyz|1571|skewer|r4rk1/1b1p1pp1/p6p/1p2pP2/2P5/PBP1N1P1/1P5P/R1BQ1K1q w - -|f1e2 b7f3 e2f2 f3d1
rRbDc|1571|free|r2qnrk1/pp3p2/2n1p1pB/4P3/8/1QpB1P2/PP3P2/R3K2R w KQ -|h6f8 d8d3 b3c3 d3c3 b2c3 g8f8
vrQ75|1571|skewer|r4rk1/1p4p1/p3ppb1/4n1P1/5P1R/2N5/PP2B1K1/7R b - -|f6g5 h4h8 g8f7 h8f8 a8f8 f4e5
LzmSk|1574|lure|r2q1rk1/pp2bppp/3p1n2/2pP4/5P2/3B3Q/PPP3PP/R1B2RK1 b - -|d8d7 d3h7 f6h7 h3d7
4ZyJt|1575|pin|3r4/1Qpk3p/p5p1/2R2p2/5q2/4r3/P5PP/1R5K b - -|f4d6 c5d5 e3d3 d5d6
Y82uU|1575|pin|1r3rk1/p1pqbppp/Q7/8/1n3P2/4B3/PPP4P/2K2BR1 b - -|e7f6 a6f6 b4a2 c1b1 a2c3 f6c3
6guqd|1576|lure|5r1k/pp2Q1bp/4B1p1/3P4/8/4q3/P5PP/3R3K b - -|e3d4 e7f8 g7f8 d1d4
UE5xB|1576|pin|r4rk1/p3bpp1/qp3n1p/2p5/8/2NRP1B1/PP2QPPP/3R2K1 b - -|a8d8 d3d8 a6e2 d8f8 g8f8 c3e2
hR919|1576|trade|r2q1rk1/1b2bppp/p2ppn2/1pn1P3/3N1P2/1PPBB3/P1QN2PP/R4RK1 b - -|c5d3 e5f6 e7f6 c2d3
xexGw|1577|mate|8/5p2/4b1pk/4Q3/5PNp/7P/5qPK/8 b - -|e6g4 e5h8
JWvqK|1578|mates|rn3rk1/pbb1Qppp/1p3n2/1B6/3B2q1/5N2/PPP2PPP/2KRR3 b - -|f6d5 e7f8 g8f8 e1e8
U9NNc|1578|mates|1b3k2/1pq2ppp/2n3n1/pQ1p1N2/3N4/2P5/PP2RPPP/6K1 w - -|b2b4 c7h2 g1f1 h2h1
tguCX|1578|plan|r3k2r/1pp2pp1/p1n1pq2/3n4/1PNP3p/P4N1P/4QPP1/R3R1K1 b kq -|c6d4 f3d4 f6d4 a1d1
nWMNi|1579|lure|8/8/8/5pp1/6k1/8/5Knp/R7 b - -|g4h3 a1a3 h3g4 f2g2
y48Nr|1579|pin|5r1k/pp2Q1bp/2p2p2/4p3/2P4p/4B3/Pq3PP1/3R2K1 b - -|b2a2 d1d8 a2c4 d8f8 g7f8 e7f8
je2Xr|1581|fork|2r1qrk1/p3b1pp/1p2pp2/3b4/2pPpBQ1/2P1P3/PPB2PPP/3R1RK1 w - -|c2e4 f6f5 e4d5 f5g4
9NkIR|1582|mate|8/4k1PK/8/1p6/8/8/7p/5Rr1 w - -|g7g8q h2h1q
KpbjJ|1582|trade|r7/1p3pkp/5qp1/1PpPR3/1nP1BP2/1r4P1/p4Q1P/R5K1 b - -|b3b1 e4b1 a2b1q a1b1
x5u2q|1582|mates|r6r/2Q1R1pp/k1p2nq1/1pP5/p7/P7/2P2PPP/6K1 b - -|f6d5 c7b7 a6a5 b7a7 a8a7 e7a7
LWxyW|1583|queen|8/8/6Bk/6pP/6r1/6pK/5P2/8 w - -|h3g4 g3g2 g4f3 g2g1q
6nAzb|1585|skewer|8/8/8/4Q2p/2K5/7P/6k1/5q2 w - -|c4c3 f1a1 c3c4 a1e5
BxlYH|1585|pin|8/3Pb1k1/p3P3/1p6/3BK2p/8/6p1/8 b - -|g7f8 d4c5 f8g7 c5e7 g2g1q d7d8q
lkT6n|1585|free|r1r3k1/1p3pp1/1q3b1p/3p1Q2/1P1P4/2P5/5PPP/R3R1K1 b - -|a8a1 f5c8 g8h7 e1a1
IKpkt|1586|mates|r3k2r/5ppp/p3q3/1pb1n3/5B2/6P1/PPQ1PP1P/3RK2R w Kkq -|c2c5 e5f3 e1f1 e6h3
ZGQyl|1586|mates|r3kb1r/pQq2ppp/4p3/3p1b2/2PPn3/5N2/PPn1PPPP/R1BK1B1R w kq -|b7c7 e4f2 d1d2 f8b4
zdiJD|1587|mates|r2qk2r/pp3pp1/2p1B3/3n4/3P4/2P3p1/PPQ2PP1/R4RK1 w kq -|e6d5 h8h1 g1h1 d8h4 h1g1 h4h2
KrYgl|1588|trade|N1b3nr/pp1k1ppp/2nB4/8/4p3/2q2N2/5PPP/R2QKB1R w KQ -|e1e2 e4f3 g2f3 c6d4 d1d4 c3d4
Qxhgq|1588|skewer|3B4/1R6/7p/5k2/5PbP/8/2PKp2r/8 b - -|f5f4 d8c7 f4f3 c7h2
pH6JI|1588|mate|r2qk2r/p1p1bpp1/4p1bp/1p2N3/3p1PP1/PP1Pn2P/1BPQP1B1/R3K2R w KQkq -|g2a8 e7h4
TPd5V|1589|plan|5nk1/1r3ppp/1qN5/3Q4/p7/1n1R4/5PPP/1R4K1 w - -|c6d8 b7d7 d5d7 f8d7
iT8Sa|1589|plan|2k5/p1p5/4KP2/1Pp5/2P5/8/5rp1/6R1 b - -|c8d8 f6f7 f2e2 e6f6
z8472|1589|mates|6k1/p4p2/4p2p/1p2P1p1/1Pp2P1K/P1B2r2/2R2R2/6r1 w - -|f4g5 h6g5 h4h5 f3h3
NLgWU|1591|mates|4R1k1/2p1Bp1p/5bp1/8/p4P2/6P1/b6P/3K4 b - -|g8g7 e7f8 g7h8 f8h6
Fa3zQ|1592|lure|2r1k2r/1pq2p2/p2b1p2/3pp2p/2b5/PN2P3/1PPQNPPP/1K1R3R w k -|b3a5 c4e2 d2e2 c7a5
JeeFc|1592|lure|r5k1/3n2Pp/2p1p1p1/3p2B1/q2P4/2Q5/1PK2PP1/1r1R2NR w - -|c3b3 a4b3 c2b3 b1d1
YSvrQ|1592|trade|1r2r1k1/pb1Qnpqp/1p1N2p1/1P4P1/4PP2/5BR1/P4K2/1R6 b - -|b8d8 d6e8 d8d7 e8g7
afpxF|1592|fork|8/p1p1k2n/1p1np3/4N1P1/5R1P/2PP3K/r7/8 b - -|a2a5 e5c6 e7d7 c6a5
lxMwa|1592|queen|8/8/2k4P/1p4b1/3Pp3/2P1Kp2/3B4/8 w - -|e3e4 f3f2 d2g5 f2f1q
1rzvR|1593|mates|5qk1/2b3p1/np1Np3/p1p1P2p/2NP2n1/PP4PP/1B4r1/R2Q2K1 w - -|g1g2 f8f2 g2h1 f2h2
I4jbd|1593|reveal|4r2k/pb3N1p/1pn3p1/3p4/8/1Pq1B1Q1/P5PP/5BK1 b - -|h8g7 e3h6 g7f7 g3c3
VYRau|1594|queen|6q1/5rPR/2kp1pQ1/p1p1pPb1/2P1P3/1P3K2/P7/8 b - -|c6d7 g6f7 g8f7 g7g8q f7h7 g8h7
FgUEX|1596|trade|8/6k1/2pBp3/r3p1PP/4P1K1/1r1P4/p4P2/3R4 b - -|a2a1q d1a1 a5a1 d6e5 g7g8 e5a1
WFQTu|1596|plan|8/1p6/6Kp/2P3p1/pP4P1/k6P/6P1/8 w - -|g6h6 a3b4 h3h4 a4a3 c5c6 b7c6 h4g5 a3a2
WQVPK|1596|mates|r3kb1r/p4ppp/bqn1p3/4P3/4B3/2P2N2/P5PP/RNBQK2R w KQkq -|b1d2 b6e3 d1e2 e3e2
NH0GR|1597|plan|6n1/3R1pbk/6pp/8/6PP/5P1r/4K3/4B3 b - -|f7f5 e1c3 g8e7 d7e7
v2Mmk|1597|fork|8/3Q2k1/2p3rp/p1Pp4/P2P3q/4P1P1/6K1/8 b - -|g7h8 d7e8 h8g7 e8g6 g7g6 g3h4
Dx1F2|1598|free|3r2k1/6pp/5p2/pp1p4/6qB/2P1Q3/PP3PK1/3R4 w - -|h4g3 g4d1 e3e6 g8h8
QSzGf|1598|pin|8/5R2/2k5/6K1/5P2/7q/8/8 b - -|h3e6 f7f6 c6d5 f6e6 d5e6 g5g6
xRwyS|1598|reveal|rnbqk1nr/pp3ppp/8/4p3/3bP3/5P2/PP4PP/RNBQKBNR w KQkq -|g1e2 d4f2 e1f2 d8d1
z8UsG|1599|reveal|4r1kb/R2bpp1p/p2p1npB/n7/4PP2/q1r3PP/P1PQN1BK/5R2 w - -|d2c3 f6g4 h3g4 h8c3
OSbnC|1600|fork|3r2k1/5ppp/2pNp3/b1P1Pn2/P7/6BP/1r3PK1/RR6 b - -|b2e2 d6b7 d8d2 b7a5
gZk9l|1601|reveal|r2q1rk1/pp3ppp/2nb4/2pb2B1/3pN3/3P2P1/PPP2PBP/R2QR1K1 b - -|f7f6 e4f6 g7f6 g2d5
rAt80|1601|trade|1rr1b1k1/1pp2ppp/p1n1p3/1N6/2R5/6P1/PP2PPBP/3R2K1 w - -|g2c6 a6b5 c6e8 b5c4
gpiap|1602|mates|rq2r1k1/1p3pBp/3p1Pp1/pB6/P2nP1PQ/2R5/1P5P/3b2K1 b - -|e8e4 h4h7 g8h7 c3h3 h7g8 h3h8
FXyV8|1603|lure|2kr1b1r/ppp2ppp/1q5n/4pb2/2B1N3/1P2PQ2/PBP2PPP/R4RK1 w - -|c4f7 f5e4 f3e4 h6f7 e4f5 d8d7
IGZr1|1603|mate|r1bqk1r1/p2pnpbp/2p1p1pB/8/3QN3/4P3/PPP2PPP/R3KB1R b KQq -|g7d4 e4d6
QduFc|1604|mates|r1b2rk1/pp3ppp/2p5/8/8/1QP1qBP1/P6P/4RR1K b - -|e3b6 b3f7 f8f7 e1e8 f7f8 f3d5 c6d5 f1f8
VlgdT|1604|fork|2q2rk1/4R1bp/3p2p1/p2P2p1/2pP3P/2P2B2/P2Q1PK1/8 w - -|d2g5 g7f6 g5e3 f6e7
r6zEt|1605|mates|r5rk/2pn3p/p2p4/3PpnNb/2B1N3/5P2/PP1K2R1/7R b - -|h5g6 h1h7 g6h7 g5f7
mQRvg|1606|pin|r3k1nr/pp3ppp/2npp3/q4b2/3P4/3BPN1P/PP3PP1/RN1QK2R w KQkq -|d1d2 f5d3 d2a5 c6a5
Fhjf7|1607|trade|r4rk1/1bq2ppp/pp1bN1n1/8/2P2P2/P3BB2/1P4PP/2RQ1RK1 b - -|b7f3 e6c7 f3d1 c7a8
hP2Gf|1608|pin|3r2k1/p3rppp/2pb4/2p5/P4P2/2PPB1PP/1P2K3/R6R w - -|a4a5 d8e8 e2f2 e7e3
lPuku|1608|plan|3r2k1/3bqppp/p4n2/4p3/2p1PP2/3Q2P1/PBP3BP/3R2K1 w - -|d3c4 d7b5 d1d8 e7d8 c4b5 a6b5
zzkNL|1608|mates|8/1R6/p2p4/k1pP2p1/5bB1/2Pr4/1P3K2/8 b - -|a5a4 g4d7 a4a5 b2b4 c5b4 c3b4
0i30Y|1610|mates|r3k1nr/p1qnpp2/3p4/1Pp2P2/1P6/3B2pP/PN1BQbP1/R1R4K w kq -|d2e3 h8h3 g2h3 c7b7 d3e4 b7e4 e2f3 e4f3
c3P18|1610|mates|r4rk1/pp2q2p/2p1bnN1/3p4/3P1Pp1/2N1P2R/PPQ5/2K4R b - -|h7g6 c2g6 e7g7 h3h8
GUrl7|1611|trade|4r2k/4Npp1/3Rp2p/p1p3n1/b1P5/6Pq/1B2Q2P/4R1K1 w - -|e7d5 e6d5 e2e8 a4e8
2quSx|1612|reveal|2r2rk1/pp1n1pp1/4p2p/4P3/1b1qNQP1/8/PPPB3P/R4R1K b - -|b4d2 e4f6 d7f6 f4d4
Cn1ir|1613|trade|q5kr/1p3pp1/3QR2p/3p2B1/8/P1b4P/2P2PP1/6K1 w - -|d6d7 f7e6 d7e6 g8h7
oXtCc|1613|trade|3r1rk1/1pq1bpp1/4pn1p/8/1B1P4/3n1N1P/4NPP1/RQ2R1K1 w - -|b4e7 d3e1 e7f8 e1f3
ZO8wg|1614|reveal|3r4/p2r1p2/5p2/4pPk1/2Bn2P1/1P5P/P4PK1/3R1R2 w - -|g2g3 d4f5 g4f5 d7d1 f1d1 d8d1
raVHr|1614|skewer|r4rk1/5pp1/p1q1p2p/2p4P/NpPBbN1b/1B6/PP2K3/R2Q3R w - -|h1h4 e4f3 e2f2 f3d1 a1d1 c5d4
1pIe6|1615|pin|4rr2/ppk4p/3p2p1/5p2/5P1n/2P1B2P/PP2KP2/3R3R w - -|f2f3 h4g2 e2f2 g2e3
TpeNn|1615|reveal|4r1k1/2R4p/5bp1/r1p5/2Pp1P2/pP1PnPB1/P3N1KP/4R3 w - -|g2h3 e3c2 e1g1 e8e2
F6eoe|1616|queen|6k1/5pp1/3p3p/Pp1rp3/8/7P/R4PP1/6K1 b - -|b5b4 a5a6 b4b3 a6a7 b3a2 a7a8q
ngTR0|1616|pin|2b3rk/4q2n/3R1p1B/p1p1pP1B/1pP1P2P/1P5K/P2Q4/8 w - -|h5g6 g8g6 d6d8 g6g8 d8g8 h8g8 d2d5 g8h8
pa2Yc|1616|skewer|1r3k1r/2pq1pp1/3p1nbp/4p1b1/4P3/1P1PNQ2/PBP1NPPP/R4RK1 w - -|e3f5 g6h5 f3g3 h5e2
vCrmK|1616|mates|7k/2Q3pp/5p2/5b2/1p1P4/1N2q3/PP6/2R3K1 w - -|g1h2 e3f2 h2h1 f5e4
32Hdt|1617|lure|r1b1kb1r/pp1p1ppp/2n1p3/8/2QPq1n1/2P1BN2/PP3PPP/RN2KB1R w KQkq -|f1d3 g4e3 d3e4 e3c4
KLgly|1617|free|8/1p2r1kp/2b5/p1P2p2/6B1/1P4Pq/P2r1Q1P/4RRK1 b - -|d2f2 e1e7 g7f6 g4h3
ia6J3|1617|mates|8/ppp1R3/5kp1/5b2/6PP/5P2/PPrr4/4R1K1 b - -|f5c8 g4g5 f6f5 e7f7
wnkba|1617|plan|1k3nr1/pp2q3/4p3/1PNrP1p1/2RnQ2p/3P3P/5PP1/2R3K1 w - -|c4d4 d5c5 c1c5 e7c5 d4d8 b8c7
15WYw|1618|mates|r5k1/1b2q1b1/p3p1Q1/1pn3N1/3P4/4P3/PP3PP1/2K4R b - -|e7f6 h1h8 g8h8 g6h7
HcLas|1619|mates|6k1/p6p/4R3/1P6/3PB1pb/P3P1q1/3Q1rP1/6K1 w - -|d2c3 f2f1 g1f1 g3f2
wHGYJ|1619|fork|4r1k1/2p2ppp/3r2q1/8/2P2P1P/5QP1/P3P1B1/4RK2 b - -|d6e6 f4f5 g6f6 f5e6
y0bXF|1619|lure|6k1/p2R1R2/4K2P/1P2p2P/8/7q/8/8 w - -|e6e7 h3d7 e7d7 g8f7 d7c6 e5e4 c6b7 e4e3
RCQWJ|1620|fork|5r1k/7p/2Q5/1p1p4/p2P4/P3b2P/BPP2q2/RK2R3 w - -|c6c3 e3d2 e1c1 d2c3
Uc83p|1620|mates|2kr3r/1pn3bp/3pbnp1/1N6/Q2B4/1P5P/P5P1/2qBK2R b K -|e6d7 b5d6 c8b8 a4a7
Vhfc4|1620|mates|r3r1k1/1p3pq1/p1p4R/6NQ/3p4/1PbPP3/P1P3PP/7K b - -|e8e3 h6h8 g7h8 h5f7
mQWbB|1620|fork|4N3/8/6k1/5p2/1r3P2/4K1PP/1P6/8 w - -|g3g4 b4e4 e3d3 e4e8
9gWGG|1621|reveal|r4rk1/2p2pp1/p1nbb1qp/1p2p3/8/N1PPQN1P/PPB2PP1/R3R1K1 b - -|e6h3 f3h4 g6g4 e3h3 g4h3 g2h3
FSHxN|1621|mates|2r5/7k/5PR1/1p4pp/1b2B3/6P1/P3K2P/2r5 b - -|h7h8 g6h6 h8g8 e4d5 g8f8 h6h8
hPDc0|1622|fork|5b2/2B2k2/2pn1pp1/1p5p/p1qP1Q2/P4N1P/1P2rPP1/3R2K1 b - -|e2e4 f3g5 f7g7 g5e4
m2DYE|1622|mates|7k/pp4bP/3p1n2/2p5/5N2/1KPB4/PP6/8 b - -|f6h7 f4g6 h8g8 d3c4 d6d5 c4d5
68Vjo|1623|mate|6k1/7p/2p2p2/p3PK1q/P3Q3/1P1B4/2Pb4/8 w - -|f5f6 h5f7
DuOVS|1623|mates|8/6p1/q3pn1p/4Nk2/p4P2/7P/3Q2P1/7K b - -|f6e4 g2g4 f5f6 d2d8
fKG0i|1623|plan|r5k1/1p3ppp/8/2B5/8/P7/1b3PPP/1R4K1 b - -|b2a3 b1a1 a3c5 a1a8
kWA9Q|1623|mate|4k3/1QP2p2/p3b3/5q2/8/2P1R3/PP1r2P1/5K2 w - -|e3f3 f5b1
66vnM|1624|skewer|8/3bk1Qp/8/8/4P3/q7/P7/1K6 b - -|e7d6 g7f8 d6c6 f8a3
UhGpG|1624|mate|r1bq1b1r/1p3ppp/3k1nn1/p2Pp3/4P3/Q4N2/PP1B1PPP/2R1KB1R b K -|d6d7 f1b5
dIOKx|1624|mates|6k1/6pp/2p4r/pbBp3q/3P4/P3P1P1/1P1Q1KP1/R7 w - -|d2a5 h5e2 f2g1 e2e3
MKytl|1625|pin|2r2k2/pp3ppp/8/5bP1/3P3P/3R4/PP6/1K1R4 w - -|b2b3 c8c3 b1b2 c3d3 d1d3 f5d3
T2UCS|1625|pin|6k1/5pp1/4b3/2p4p/2Pq3P/1P2QBP1/5r1K/4R3 w - -|h2g1 f2f3 e3d4 c5d4
Hsn4F|1626|queen|8/8/1p1P4/p1p3Np/P4knP/2P1pp2/1P6/4RK2 w - -|d6d7 g4h2 f1g1 f3f2 g1g2 f2e1q
WFrU9|1626|pin|r3k2r/pp1n1pp1/2p1p1p1/4q1P1/8/3Q4/P2N1P1P/3RK1NR w Kkq -|d2e4 d7c5 d3d4 e5e4 d4e4 c5e4
58FW7|1627|mates|2b5/1pQr1k1p/p4p2/2p1p3/6R1/P1Pq1P2/1P4PP/6K1 w - -|c7c8 d3e3 g1f1 d7d1
yHFP2|1627|mate|r2qr3/pp1nb3/2n2pkB/3pP3/3P2Q1/7P/PP1N3K/R7 b - -|g6f7 e5e6
ssBdE|1628|lure|r2qkbnr/pQ3p1p/6p1/8/2Pp4/7P/PP1K1PP1/RN2R3 b kq -|g8e7 b7c6 d8d7 c6a8
Sa8A6|1629|pin|8/8/4k1p1/4P3/1r2NK1P/8/6P1/8 w - -|g2g4 e6d5 f4g5 b4e4
VdYR8|1629|mate|r6r/pp1Rbkpp/6b1/1B1Np3/8/8/PP4PP/2K2R2 b - -|f7e6 d5c7
vxbuB|1629|mates|r2q1rk1/1p1b2p1/p1n1p1P1/8/3P4/P7/1P3PP1/R1BQK2R b KQ -|d8f6 h1h8 g8h8 d1h5 h8g8 h5h7
LKHXP|1630|pin|3r2k1/ppq2ppp/5b2/3rpQ2/3P4/4B1RP/PP3PP1/3R2K1 b - -|e5d4 f5f6 c7g3 f6d8 d5d8 f2g3
VzzOB|1630|plan|6r1/2q5/2B1bk2/p1Q1pp1p/3p1n2/1P1PP1NP/5P1K/6R1 b - -|f4d3 g3h5 f6f7 c6e8
WZOVu|1631|plan|5rk1/Q4pbp/6p1/2N5/3P1P2/1P2P2q/P3RP2/5K2 w - -|f1e1 h3h1 e1d2 f8a8 a7a8 h1a8
XNHTw|1631|mates|NnbR4/ppp1rpbp/2k3p1/4n3/8/8/PPP2PPP/4KBNR w K -|d8c8 e5f3 e1d1 e7e1
ez55L|1631|reveal|2k4r/1p3pp1/p1p1pn2/P3N1pr/2PP3P/1Q2R1Pq/1P3P2/R5K1 b - -|g5h4 g3g4 h5e5 e3h3
VWXGc|1632|plan|4RR2/p5rk/8/2p3pp/8/P4N1P/4p2K/3r1b2 b - -|d1d3 f8h8 h7g6 f3e5 g6f5 e5d3
aYsJZ|1632|lure|4r1k1/2p2pp1/6p1/q2P4/p1Q5/P6P/1P3PP1/2R2K2 w - -|c4c7 e8e1 c1e1 a5c7
zdEoo|1632|mate|6r1/ppp1k2p/8/3p1Q2/3N4/1PP1B3/P6p/6rK w - -|e3g1 h2g1q
TMmBE|1633|plan|r2qrbk1/3b1p1p/2p3p1/3P4/2p5/P4N2/1BBQ1PPP/3R2K1 b - -|d8a5 d2d4 c4c3 b2c3 a5c3 d4c3
uXcL7|1633|plan|8/pp2r3/3R1Np1/3p4/2pPbK1k/2P5/PP6/8 w - -|f6d5 g6g5 f4e3 e4d5
aIPGn|1634|fork|2r2rk1/1p1n2pp/p3p3/6q1/R2PPn2/1Q4P1/PP3P1P/1B3R1K b - -|f4h3 b3e6 g8h8 e6h3
AImmA|1635|pin|3rkb1r/p2q1pp1/1p2p2p/2pn4/8/3P1QBP/PP3PPN/R3R1K1 b k -|f8d6 f3d5 d6g3 d5d7 d8d7 f2g3
v49gw|1635|fork|1k1rr3/1p3pp1/1P3n1p/2Q2N2/N1p3PP/P2p1n2/8/2R3K1 w - -|g1f2 f6e4 f2f3 e4c5
6aDiG|1637|skewer|8/1p4r1/p3k3/4p3/1PP5/P3K3/8/5R2 w - -|e3f3 g7f7 f3e2 f7f1 e2f1 e6f5
jlT4c|1637|lure|r3k1r1/ppp2p2/3p3p/3P4/2P1nQ2/2PB1R2/P4KP1/4R2q w q -|d3e4 g8g2 f2e3 h1e1
mz64l|1637|plan|6k1/6p1/3K3p/8/4P3/8/8/8 b - -|g8f8 d6d7 g7g5 e4e5 f8f7 e5e6
uFy5L|1638|fork|8/1p3p2/pr1k2pp/R1p5/1PP1KP1P/P7/5P2/8 b - -|c5b4 c4c5 d6c6 c5b6
BT99U|1639|pin|r3kb1Q/1p1q3p/4p1p1/p1Pp4/1P6/2P5/P2B2PP/R5K1 b q -|a5b4 d2h6 e8c8 h6f8
blJbS|1639|plan|6r1/2Qp1p2/5q1p/2pPk3/R7/P7/1P6/K7 b - -|e5d5 c7d7 d5e5 d7c7 f6d6 a4e4 e5e4 c7d6
H0YYw|1641|fork|r3k2r/pp2qp2/3p1n1p/b5p1/2Bn4/6B1/P4PPP/RN1Q1RK1 b kq -|d4f5 d1a4 e8f8 a4a5
aR0rd|1641|queen|8/5Q2/6pk/8/5P2/6K1/p7/r7 w - -|f4f5 a1g1 g3f3 a2a1q
iuOjz|1641|queen|8/8/8/8/p7/P1P1Npk1/1P6/1b3K2 w - -|c3c4 b1d3 f1e1 f3f2 e1d2 d3c4 e3c4 f2f1q
oQztS|1642|fork|8/5k2/1Q6/4pp2/PKP5/8/1n6/8 w - -|b4c5 b2a4 c5d5 a4b6 d5e5 f7g6
B3wSt|1644|skewer|2rr2k1/5ppp/p7/1pn1qP2/1Q6/1P1p1BP1/P4P1P/2RR2K1 b - -|e5f5 f3g4 f5d5 g4c8
RP50Z|1644|fork|r1b2b1r/3npkpp/pq1pN3/1p1P4/1P6/P1Q1B3/5PPP/R3K2R b KQ -|b6b7 e6d8 f7g8 d8b7
31KD6|1645|mates|3r2k1/pp3p2/2pq4/4b3/1PP3Pp/4Pp1N/P1Q2P2/2R3K1 w - -|c2f5 d6d1 c1d1 d8d1
FEMHy|1645|mates|2r2rk1/p2b2pp/1q2p3/3pP3/1n6/N4P1Q/5nPP/RBB2R1K w - -|f1f2 c8c1 f2f1 c1f1
vc2JZ|1645|pin|b5k1/q4p2/2pQpbp1/1pP4p/1B5P/P3PBP1/5PK1/8 w - -|f3c6 f6e7 d6d4 a8c6
aDVG7|1648|free|1k1r2r1/1P3p2/P1q2p2/7p/8/5N1P/2P2QP1/R6K w - -|f2g3 g8g3 a6a7 b8b7 a7a8q d8a8
9qBuf|1649|reveal|rn3bnr/pppk4/3pP3/7p/3P1Bpq/8/PPP3P1/RN1Q1RK1 b - -|d7c8 f4g5 h4g5 f1f8
gGI6x|1649|free|4r1k1/1p2qppp/p4b2/2R5/P5n1/1BP3P1/2P2Q1P/4R2K w - -|e1e7 g4f2 h1g2 f6e7
h862Y|1649|mates|1k1r4/p3pQ2/1n6/1qN1P3/1p2B3/1N3P2/PPP5/1K6 w - -|f7e7 d8d1 b3c1 d1c1 b1c1 b5f1 c1d2 b6c4
vjbIH|1649|queen|5k2/p1P2ppp/3rq3/4p3/4Q3/8/1r1N1PPP/3R2K1 b - -|d6d2 e4a8 e6e8 a8e8 f8e8 c7c8q
1Qq5e|1650|queen|8/1kP5/1P6/8/8/5B1P/3K1b2/1q6 b - -|b7c8 f3g4 c8b7 c7c8q b7b6 c8b8
KEuUG|1650|pin|5r1k/p1pqb2n/2np3p/1p3r2/4pPQ1/2PP3P/PP4BN/R1B2RK1 w - -|g2e4 f8g8 e4g2 g8g4
hWGmH|1650|pin|4R3/1p1r1pkp/3p1bp1/1P1P4/N4P2/1P4P1/q6P/3Q2K1 w - -|a4b6 a2a7 g1g2 a7b6
6t2xU|1651|mates|3r1k2/6RP/5pK1/5Nn1/p3r3/P7/5P2/3q4 b - -|g5h7 g7f7 f8g8 f5h6 g8h8 f7h7
yksbX|1651|lure|r1k4r/1bp3Q1/1p2p3/p2pP3/8/4B3/1Pq3PP/R3KR2 b Q -|c2h7 f1f8 h8f8 g7h7
I4Qsp|1653|fork|5rk1/1p1q4/p1p2rp1/3pn1Q1/3R1N1P/1P6/P3B3/6K1 b - -|g8g7 f4h5 g7h8 h5f6
54u96|1655|lure|8/8/4P1k1/p1p3b1/Pp2B1K1/1P6/8/8 b - -|g6f6 e6e7 f6e7 g4g5
BSsNg|1655|fork|r1bqr1k1/ppp3pp/8/4n3/4p3/P1B1P2P/1PPN1KPR/R2Q4 w - -|d2e4 d8h4 f2g1 h4e4
EGmT4|1655|lure|r1b2rk1/pp4pp/2p5/3nN2q/3Pp2B/P3P3/2Q2PPP/R4RK1 w - -|c2e4 c8f5 e4f3 h5h4
flFWD|1655|mates|8/1pk1N1RQ/p1p1p3/3p4/2q5/8/PPPK1r1P/7R w - -|d2c1 c4f4 c1b1 f2f1 h1f1 f4f1
m1Woq|1655|trade|1rbq1rk1/4ppbp/pn1p2p1/3P3n/1Pp1P3/P1NBBN2/2Q2PPP/1R3RK1 w - -|e3b6 c4d3 b6d8 d3c2
rZ3H6|1655|fork|r6r/ppk3pp/1bnBbq2/8/3P4/2N5/P4PPP/R2QR1K1 b - -|c7d6 c3e4 d6c7 e4f6
fbdGh|1656|reveal|4r1k1/pp2Bp1p/1qp3p1/3pn3/3b4/1BN3Q1/PPP2PPP/4R1K1 w - -|e7f6 e5f3 g2f3 e8e1 g1g2 d4f6
4sHbn|1657|skewer|8/5R2/8/6p1/2k1KbB1/5P2/8/3r4 w - -|f7f4 d1d4 e4e5 d4f4
NX2Js|1658|fork|6qk/R5bp/1p4p1/8/3p4/3B1Q1P/PP3PP1/4r1K1 w - -|g1h2 g8b8 g2g3 b8a7
hIVF6|1660|free|5r1k/ppp3p1/2n5/8/3PQ3/P1P1N1P1/3qBK2/5R2 w - -|f2g2 d2e2 g2h3 f8f1 e4h4 h8g8
68Vli|1661|plan|8/1p3kp1/p1p4p/2Pp1K1P/1P1P4/4P3/1P6/8 w - -|f5e5 g7g6 h5g6 f7g6 e5d6 h6h5 d6c7 h5h4
Zd0GR|1663|queen|8/pp4k1/7p/4pR2/2p5/3n1K1P/PP4P1/8 w - -|b2b3 c4c3 f3e4 c3c2 e4d3 c2c1q
YPJnD|1664|mate|8/p4Q1p/1p2P2k/4p1b1/1qP3P1/1P6/P1p4P/2R3K1 b - -|g5c1 f7f6
dKXwU|1664|reveal|4r1k1/5pp1/2rBbn1p/3p4/p7/P3RP2/BPP4P/2KR4 w - -|d6e5 d5d4 e5d4 e6a2 e3e8 f6e8
fzM0D|1664|queen|r7/1b4kp/1P1q1pp1/3pp3/8/1Q2B1PP/5P2/2R3K1 b - -|a8c8 c1c8 b7c8 b6b7 d6b8 b7c8q
k7hYL|1664|mate|r6r/1R1b1ppp/p2kpn2/2Bp4/q7/8/P3BPPP/1Q1R2K1 b - -|d6c5 b1b6
5rWdE|1665|reveal|1r3bk1/1p5p/1npq2pP/r2p1pB1/p4P2/P1PBP3/1P2RQ1R/2K5 b - -|d6e6 e3e4 d5e4 f2b6
Xt3l6|1667|mates|5r1k/6pp/1pN1p3/pP2N2P/6K1/P7/4r3/3Rb3 b - -|h8g8 c6e7 g8h8 e5f7 f8f7 d1d8 f7f8 d8f8
t6cIW|1667|trade|2kr1b1r/1ppq1p2/p1n4p/2Pp2pN/B2P2b1/P1P5/5PPP/R1BQ1RK1 w - -|h5f6 g4d1 f6d7 d1a4
tGEc8|1667|lure|r1bq1rk1/ppp2ppp/2p5/2b1n3/2P5/1P6/PB2PPPP/RN1QKB1R w KQ -|b2e5 c5f2 e1f2 d8d1
4o18u|1668|reveal|8/2Q2p1k/1p2p3/3p4/PP1PnPp1/3KB3/7q/8 b - -|h7g6 f4f5 g6f5 c7h2
J8wX0|1669|skewer|2kr3r/2p4p/1p4p1/4Pq2/Q2P4/2P5/PP1K2PP/7R b - -|f5e5 a4a8 c8d7 a8d8 h8d8 d4e5
u5P2M|1669|reveal|r3k2r/1p2bppp/p1b2n2/2p1Np2/3q4/2NP4/PPP3PP/R1B1QR1K b kq -|e8g8 e5c6 b7c6 e1e7
vkwng|1669|mates|r2r1bk1/p5pp/6n1/3p1Q2/3Bp3/1P2P1qP/P4RP1/1B3RK1 b - -|f8d6 f5f7 g8h8 f7g7
qqncx|1670|plan|6k1/p4pp1/4p2p/3q1n2/2R4P/P1Q5/1P3PK1/8 w - -|f2f3 d5c4 c3c4 f5e3 g2f2 e3c4
ogGrB|1671|lure|8/8/4pn2/2p2kpp/2N1P3/5K1P/6P1/8 b - -|f6e4 g2g4 f5f6 f3e4
HsZZ8|1672|mates|6k1/1R3Npp/4p3/3pN3/3Pn2P/b3P1nK/P4PP1/2r5 w - -|f2g3 e4f2 h3h2 c1h1
LVWMw|1673|fork|rnb2rk1/pp3p1p/1q3p2/2bpp3/7B/1B1P4/PPP2PPP/R2QK1NR w KQ -|d1f3 b6b4 c2c3 b4h4
cReH5|1674|mates|r4rk1/1QB2pqp/pp6/2b5/6PK/8/P4PBP/R5NR w - -|g1f3 c5f2 h4h3 g7h6 f3h4 h6h4
yrt3S|1675|plan|r2q1rk1/pp2bppp/2p5/3p3n/3PnB2/3B1N1P/PPP2PP1/R2Q1R1K w - -|d3e4 d5e4 f4e5 e4f3
9zK5B|1676|mates|2k3r1/1b1p4/pp6/3P1r2/1p1R1p2/1P3B2/5P2/1K2R3 b - -|g8g5 e1e8 c8c7 d5d6
yhcRE|1676|plan|8/8/6p1/2k4p/2p2K1P/2PrR1P1/8/8 b - -|c5d5 e3d3 c4d3 f4e3 d5c4 e3d2
rEh4D|1677|skewer|r4rk1/1pp2ppp/p1nbqn2/8/1P1p4/P2P3P/1BP1NPP1/RN1Q1RK1 w - -|e2d4 e6e5 d4f3 e5b2
inUSv|1679|fork|8/8/4k2p/6p1/1p2P1n1/1PpNK1P1/6P1/8 w - -|e3f3 g4e5 f3e3 e5d3
w6VAi|1679|lure|8/2p2kb1/2P4p/4p1p1/4BpPn/1P5P/P2q1P2/1Q4KR w - -|b1d3 d2e1 d3f1 e1e4 f1c4 e4c4
6Gtoo|1681|mate|1k1r3r/ppp3p1/1b3p1q/4p1N1/8/2PP1QP1/PP3PK1/R1B3R1 w - -|g5e4 h6h3
9eAKW|1681|trade|1r1r4/p3Npk1/5pp1/q1n5/P2N4/4PP2/3b2PP/1Q1R1R1K w - -|e7c6 b8b1 c6a5 b1d1 f1d1 d2a5
DkrxR|1681|trade|rn3rk1/p3Bppp/1p6/2p5/8/4PN2/PP1RbPPP/2R3K1 b - -|e2f3 e7f8 g8f8 g2f3
yQxit|1682|reveal|rnbqk2r/ppp2Bbp/6p1/4pnN1/4pp1Q/2PP4/PP3PPP/RNB1K2R b KQkq -|e8f8 g5e6 c8e6 h4d8 f8f7 d8c7
LuHE9|1683|plan|5rk1/1pp1b1p1/p3Q2p/1n4p1/1P1p4/P2q1N2/1B3K2/R6R b - -|f8f7 e6f7 g8f7 f3e5 f7e6 e5d3
xU1fy|1685|trade|1r1r2k1/4bppp/2bppn2/qp2P3/1n3P2/1PN1BN1P/P4QP1/1BRR2K1 b - -|c6f3 e5f6 f3d1 f6e7
kVjaq|1688|lure|4r2r/1p1b2p1/1kp2q2/p1b3p1/PPQNB2p/2P5/5P1P/2KRR3 b - -|a5b4 a4a5 b6c7 c4c5
GL0Um|1689|plan|rn1qk1r1/pbpp1p1p/1p2pn2/6B1/2PP4/P1P2NP1/4PP1P/R2QKB1R w KQq -|f1g2 g8g5 f3g5 b7g2
RzbEh|1689|plan|2r5/q2bp1kp/p2p1pp1/3P4/1Q2PP2/6PP/P2n2BK/2R5 w - -|c1c8 a7f2 b4d2 f2d2
DcYrK|1690|pin|8/5pk1/5rp1/P1p1Q1q1/8/2P5/6P1/4R1K1 b - -|g5d2 e1f1 d2d6 e5f6 d6f6 f1f6
H6cHH|1690|fork|r2q2k1/pb4pp/1p2p1r1/2ppB1b1/3P4/2P1PQ1P/PP1N2P1/R4RK1 b - -|c5d4 f3f7 g8h8 f7b7
ycfnE|1690|mates|Q2n2k1/4qppb/5p1p/3p4/P2P1PP1/1p5B/1Pr1P2P/K2R2R1 w - -|a8d5 e7a3 b2a3 c2a2
59XGZ|1692|fork|r7/1p1k1P2/p7/2q5/3p4/2PB1Q2/PP5P/7K b - -|d4c3 f3b7 d7e6 b7a8
HPldM|1692|plan|r7/3b1qrk/1Q3b1p/p2Pp3/4P3/5PB1/4B1RP/R6K w - -|a1a5 f6d8 a5a8 d8b6 a8h8 h7h8
ITUMf|1692|plan|8/8/8/p2k2K1/1p6/2p4P/P7/4N3 w - -|h3h4 a5a4 h4h5 b4b3 a2b3 a4b3
vML75|1692|lure|8/1p2qkp1/2p2r2/3pp2Q/PP1P2p1/1K2P1P1/6P1/7R b - -|f6g6 h1f1 f7g8 h5g6
iCAzB|1695|reveal|r4k1r/p1n5/3npPpp/1p1pB3/1Pp3P1/N7/P6P/4RRK1 b - -|c7e8 f6f7 d6f7 e5h8
1Jcqv|1696|free|rn1qkb1r/p2bpppp/8/1B6/3pn3/8/PPPPQPPP/R1B1K1NR w KQkq -|e2e4 d7b5 e4a8 b5c6 a8a7 c6g2
0P1ZJ|1697|lure|6k1/1p3p2/3bq1p1/1P1R3p/2Q5/r3PNPP/4NnK1/8 w - -|g2f2 e6e3 f2f1 e3f3
bfapx|1698|plan|rr4k1/p3ppbp/1n1pn1p1/3N4/1R2P3/q4N2/2QB1PPP/1R4K1 b - -|b6d7 b4b8 a8b8 b1b8 d7b8 c2c8
9tQPI|1699|reveal|1r3rk1/p1p1bppp/2pqbn2/3p2B1/3P4/2NB4/PPP2PPP/R2Q1RK1 w - -|a1b1 f6g4 f2f4 e7g5
Pi3oT|1700|mates|8/5R2/4P1p1/8/2p1kP2/1p3rP1/1P5P/2K5 w - -|e6e7 e4d3 e7e8q f3f1 e8e1 f1e1
9KXDa|1701|mates|6k1/4pp1p/Q3b1p1/8/8/4B3/P1q2PPP/1rR3K1 w - -|a6a3 c2d1 c1d1 b1d1
jcDAq|1703|lure|8/4n2p/pb2Nk2/1p2p3/4PP2/1B6/PP1r2PP/2R2K2 w - -|c1c2 d2c2 b3c2 f6e6
QgUZB|1704|skewer|8/5k1p/5P2/1pN1B1PP/1p6/pP3K2/8/5r2 w - -|f3e4 f1e1 e4f5 e1e5 f5e5 a3a2
tsNQa|1704|mates|1R3bk1/5Qp1/4P2p/p2p4/3P2K1/2P4P/P5P1/4q1r1 b - -|g8h7 f7f5 g7g6 f5f7 f8g7 f7g8
5tkVy|1706|skewer|3r2k1/p4R2/2pNp1pp/2P4q/8/3Q1K2/5PPP/8 w - -|g2g4 h5h3 f3e4 h3d3 e4d3 d8d6 c5d6 g8f7
diPvd|1706|queen|1k1rr3/pp5p/8/4p3/6P1/PP1R2QP/2p3B1/q1K1R3 w - -|c1d2 d8d3 g3d3 a1e1 d2e1 c2c1q
gxXwS|1706|mate|rq3knQ/p1pbbrp1/2p4p/2B1N3/8/2P5/PP3PPP/RN2R1K1 b - -|e7c5 e5g6
D5at7|1707|mates|3r2k1/R7/p3R1p1/2B1b3/1P6/8/P1Kr1PP1/8 w - -|c2b3 d8d3 b3c4 d3c3
FoScP|1707|trade|8/p3pb1k/4pb1P/1p3P2/3q2R1/6Q1/P5PK/8 b - -|f6e5 g4d4 e5g3 h2g3
7FjCw|1710|mates|1n5k/p4rp1/4B2p/3N4/3q1B2/6Q1/PPb3PP/5Kb1 w - -|e6f7 d4d1 g3e1 c2d3 f1g1 d1e1
DsXTt|1710|mate|rn2k1nB/ppp2p1p/8/2bP4/2q3b1/5Q2/P4PPP/RN2K1NR w KQq -|f3g3 c4c1
msRo2|1710|lure|r1b3k1/p1pN2p1/2pq3p/3p1P2/3b1B2/2NP4/PPP1rPPP/4RRK1 w - -|f4d6 d4f2 f1f2 e2e1 f2f1 e1f1
uIjvo|1710|plan|8/6p1/7p/1P2k3/8/4K3/6P1/8 b - -|e5d5 e3f4 d5c5 f4f5
G7blm|1711|plan|5nk1/pp2r1pp/3q4/6P1/3p2B1/1P1Qp2P/P5P1/4R2K b - -|f8g6 d3c4 e7f7 g4e6
8B53G|1713|mates|r2q1r2/5pk1/p3pNpp/1p2Pn2/P1pp1PP1/1P3R1Q/2P4P/2R3K1 b - -|f5e7 h3h6 g7h6 f3h3 h6g7 h3h7
Zl5D2|1714|reveal|5rk1/2pq2p1/2Rp3p/3Pp1b1/Q3N3/3P2P1/P3PPBK/1r6 b - -|d7g4 e4f6 g7f6 a4g4
njfwV|1714|mates|8/p7/1b1R1R2/7p/5Pk1/6P1/r6P/7K w - -|f6g6 g4h3 d6b6 a2a1 b6b1 a1b1
w9Jal|1714|reveal|r4rk1/ppqnppbp/5np1/4N3/3P1B2/8/PP3PPP/RN1Q1RK1 b - -|a8c8 e5g6 h7g6 f4c7
QSEvZ|1715|pin|2kr2r1/p1p4p/2Qn1p2/3p1q2/8/2P1PN1P/PP3PP1/R4RK1 w - -|a1d1 f5f3 c6a8 c8d7 a8d8 d7d8
VYEDA|1716|pin|r2qr1k1/5pp1/2Q3b1/2P3bp/1P1B3P/P3P3/5P2/R3KB1R w KQ -|h4g5 d8d4 a1d1 d4c3
Zkv2z|1716|mates|7k/5q1p/5P1Q/p3p3/3pP3/rbpP3P/P1P1N3/K5R1 w - -|g1g7 a3a2 a1b1 b3c2 b1c1 a2a1 c1c2 f7a2
bof0H|1716|lure|8/1p3pR1/p4P2/P1k4p/2b1BP2/2K5/2P4r/8 b - -|h2f2 g7g5 c5d6 c3c4
uy7HT|1716|mate|6k1/6pp/3p3q/RP1PpbK1/2P5/6P1/8/R7 w - -|g5f5 h6g6
MBnP0|1718|fork|3r2k1/ppp2pp1/2nq3p/2N5/3Pr3/2Q5/PPP2PPP/3R1RK1 b - -|e4d4 c5b7 d4d1 b7d6
YhLPh|1718|reveal|2r5/2P1k1pp/8/p4Q2/1p2p3/1P1q1P2/P5PP/2R2K2 w - -|f1f2 e4e3 f2g1 d3f5
doURC|1718|mates|8/8/p6p/1p1B1k2/3R4/P1B1p1K1/2Pnr3/8 w - -|d5f3 d2f1 g3h4 e2h2
2XYvD|1719|reveal|2r3k1/nbqp1rbp/p3p1p1/1p6/8/1QNRBN2/PPP2PPP/2K4R w - -|e3a7 b7f3 g2f3 c7a7
CQMdx|1719|plan|4k3/1p4p1/3p4/p2Pp1Pp/P3P2P/3K4/8/8 b - -|e8d7 d3c4 b7b6 c4b5 d7c7 b5a6 b6b5 a6b5
Rorc5|1719|reveal|3q4/3b1pk1/1p1N2p1/p1pQ3p/8/1P2P2P/P4PP1/6K1 b - -|d7e6 d6f5 e6f5 d5d8
bXRPM|1719|plan|r3k2r/p1q2ppp/2p2n2/4b3/3p4/5Q1P/PPP2PP1/RN2R1K1 w kq -|e1e5 c7e5 f3c6 e8e7
q4Yte|1719|reveal|6k1/1q4n1/p5Np/1p1n4/3PR2P/1P3QP1/P1r2PK1/8 b - -|d5f6 e4e8 g7e8 f3b7
Wq5OM|1720|lure|r3r1kb/pp1bqp1p/1np3pB/8/3NP3/1PN2P2/P2Q2PP/2RR2K1 w - -|h6g5 h8d4 d2d4 e7g5
82LTg|1721|reveal|rn2k2r/ppp1q1pp/3bQn2/3p3b/3P4/2NB1N1P/PPP3P1/R1B1R1K1 b kq -|h5f3 e6c8 e8f7 e1e7
5eKdh|1722|mate|2r5/2P2pk1/3p2p1/4p3/1BQ1Pb1p/5PnP/1PRN1KP1/3q4 w - -|c2c1 g3h1
9dlGY|1722|lure|r1b2b1Q/ppp2k2/5np1/6B1/4P3/7P/PPP2RP1/RN1q2K1 w - -|f2f1 f8c5 g1h2 d1f1 h8f6 f1f6 g5f6 f7f6
gVWSb|1723|fork|r3r1k1/2R2pp1/2R4p/1p6/pNnP4/4P1P1/5P1P/6K1 w - -|c7b7 c4a5 b7b5 a5c6
1gtL9|1724|pin|1k2r3/pp4p1/2bp4/5P1p/2R1n3/P3BK1P/1P4P1/3R4 w - -|f3e2 c6b5 e2f3 b5c4
9U8hk|1724|lure|4r1k1/p1R2p1p/6p1/8/3P2Q1/1n1q4/5PPP/3R2K1 w - -|c7c8 d3d1 g4d1 e8c8 h2h4 c8c1 d1c1 b3c1
LULfL|1724|lure|4r1k1/p5pp/1p2P2n/1pp5/4B3/7P/PPP3P1/3K1R2 b - -|e8f8 e4h7 g8h7 f1f8
J6sYm|1725|mates|8/4Q1pp/4p1k1/1q1pP3/p2P1K1P/8/6P1/8 b - -|b5b6 h4h5 g6h6 e7g5
ju5Jg|1725|plan|1k3r1r/ppp3p1/2p5/b3p2q/4P1p1/2P1Q1B1/PP3PPP/3RR1K1 w - -|d1d7 a5b6 e3d2 b6f2 d2f2 f8f2
1tc29|1726|mate|2k4R/1p6/p1qrp3/5p2/4nBpQ/P5P1/1P6/1K6 b - -|c8c7 h4d8
wrQV3|1726|fork|3q2k1/p3n1pp/1p1pr3/1Q2pp1B/8/2r5/P1P2PPP/3R1RK1 b - -|c3c2 b5b3 d6d5 b3c2
FHxry|1727|reveal|r4rk1/2q1n1p1/2p1pb1p/p1B1p2P/Pp2P1P1/5Q2/1PP1NP2/2KR3R w - -|c5e7 f6g5 e7g5 f8f3
Wseam|1727|mates|r1b1k2r/pppp1ppp/2n5/2b1p3/P3n2N/7P/NPPP1PP1/R1BQKB1R w KQkq -|d2d3 c5f2 e1e2 c6d4
zzI7I|1727|mates|r2qr3/ppp5/5bp1/1k1p4/P2P4/2Q5/1Pn1P1K1/5R1R b - -|b5a6 c3d3 b7b5 d3b5
GvqQf|1728|fork|7k/6p1/p2p1rnp/5p2/2r2P2/2PR2KP/P1B2P2/3R4 w - -|d3d6 c4c3 d1d3 c3c2 d6f6 g7f6
Oj84h|1728|fork|5rk1/pB3pp1/5q1p/5b1Q/3r4/6P1/P4P1P/R3R1K1 w - -|a1d1 f5g4 d1d4 g4h5
Szt79|1728|lure|r1r2k2/p4pbp/4p1p1/8/N3Q3/8/Pq3PPP/3R1RK1 b - -|b2c2 d1d8 c8d8 e4c2
HNrlE|1729|free|3qk2r/p1b1npp1/6p1/8/Qn1P4/4PP2/P1rBKP1P/2R4R b k -|c2c6 d2b4 d8d7 b4e7 c6c1 a4d7 e8d7 h1c1
Zj3oW|1729|queen|1kr5/1p4Q1/4p2p/3pP3/3P4/p1P5/q2N2PP/5RK1 w - -|f1b1 a2b1 d2b1 a3a2 b1d2 a2a1q
yBqkf|1729|plan|r2qk2r/p2np1bp/6p1/3Q2P1/8/4B2P/PPP5/2KR3R b kq -|d7b6 d5c6 b6d7 d1d7 d8d7 c6a8
FDGiK|1730|plan|3r1n1k/pq4rp/5Q2/2p5/2PP4/P1K5/2B2P1P/6R1 w - -|f6d8 b7f3 c2d3 g7g1
WJUHq|1730|fork|rn1qk2r/pp3ppp/4b3/3pPpN1/8/2N5/PP2RbPP/R1BQ3K b kq -|f2h4 d1a4 b8c6 a4h4
1nVsi|1731|plan|6k1/1N3p1p/1q3np1/8/Q3Pp2/5P1P/5bK1/3R4 w - -|d1d6 b6b2 d6d8 g8g7
3TlQa|1731|pin|7r/pp1qbk2/5prp/2p1n2Q/4NP2/1PPpP2P/P2P4/R3K2R b KQ -|h8g8 f4f5 d7c6 f5g6
4NyXf|1732|mates|1nkr3r/Q1p2p2/1p2p3/PB1pPq2/3P1p2/2P2N1P/1P3bPK/R5R1 w - -|a5b6 f2g3 h2h1 h8h3 g2h3 f5h3 f3h2 h3h2
G8nZr|1732|fork|r1bqkb1r/pp2pppp/3p2n1/3P2N1/5P2/3B4/PP4PP/RN1QK2R b KQkq -|g6f4 d1a4 c8d7 a4f4
YjDsk|1732|queen|8/3k4/p1p5/P3p1b1/1PP1Nppp/2K3P1/5PP1/8 w - -|e4g5 f4f3 g2f3 h4h3 f3g4 h3h2 g5f3 h2h1q
yAceS|1732|mates|6rr/pbq2pQ1/1pn1kp2/3p4/3P4/2PB1N2/PP3PPP/4R1K1 b - -|e6d6 g7f6 d6d7 d3f5
C7oci|1733|pin|2k4r/pp3pp1/2n3p1/2Pp2q1/5P2/1Q4B1/PP4Pr/2RR3K w - -|g3h2 g5f4 h1g1 f4h2
D0Eh4|1733|lure|r1bqkb1r/ppp1pppp/5n2/3n4/2B5/P1N2N2/1PP3PP/R1BQK2R b KQkq -|d5c3 c4f7 e8f7 d1d8
UH8ik|1733|mates|1r2r1k1/1P3pp1/7p/pQ3P2/P7/2Rnq1P1/6BP/2R3K1 w - -|g1h1 d3f2 h1g1 f2h3 g1h1 e3g1 c1g1 h3f2
qd0pH|1733|mate|r6k/pp1n2Bq/2p3Q1/2PpPp2/3P3b/2N4P/PP3r2/6RK b - -|h8g8 g6e6
xbfBK|1733|pin|6k1/4pp1p/3p2p1/1NpPq3/8/4P3/3Q1PPP/r1R3K1 w - -|c1d1 e5b2 d2e1 a1d1 e1d1 b2b5
2GVsY|1734|pin|2k5/ppp2pp1/8/3r2q1/8/6PQ/PPP3P1/1K1R4 b - -|g5f5 d1d5 f5h3 g2h3
K1EdX|1734|fork|2b1r2k/p1p1q2p/1p1b2pB/8/3PnP2/1B2P2Q/PP4RP/4R1K1 w - -|h3f3 e7h4 e1b1 h4h6
VJnw6|1734|mate|2R2bk1/8/p2p2p1/5r1p/4r2K/7P/PPR3PB/8 w - -|h4g3 h5h4
oygLn|1734|skewer|1r4k1/7p/2R1P1pP/8/8/1PK2R2/8/4r3 w - -|f3f7 e1c1 c3d4 c1c6 f7g7 g8h8
Dz7Us|1735|mates|2r3k1/1p2ppb1/3p4/p7/6b1/3Q2N1/1qPK3R/7R b - -|c8c3 h2h8 g7h8 d3h7 g8f8 h7h8
Kf9Ev|1735|mates|rn1qrk2/6pB/2pb1pQB/1p6/p2P2Pp/P1P4P/1P3P2/2Kb3R b - -|d8d7 g6f6 d7f7 h6g7
4Xxej|1736|lure|3q2rk/1p2pQ1p/3p1ppB/p2P4/7P/1Pr5/P4PP1/4R1K1 b - -|d8e8 h6g7 g8g7 f7e8
Zu7lC|1736|queen|8/8/1pp5/p1k2p2/P1P3p1/2K3PP/1P6/8 w - -|h3h4 f5f4 h4h5 f4g3 h5h6 g3g2 h6h7 g2g1q
3eoAm|1737|plan|6k1/r1bR1ppp/1pn5/p7/P3qP2/4r1P1/1BP1N2P/3QR1K1 b - -|c6b4 d7c7 a7c7 d1d8 e4e8 d8c7
KyeuC|1737|queen|4b1k1/5p1p/4p1p1/1p6/3QP3/p1P2PNP/4B1PK/2q5 w - -|d4d8 a3a2 d8e8 g8g7 e8b5 a2a1q
QHlx8|1737|reveal|r1r2k2/1p2ppbp/3p1np1/q1PP4/p2B4/4QP2/PP2B1PP/2RR2K1 b - -|f6d5 d4g7 f8g7 d1d5
lm4Go|1737|mates|kr6/ppQP4/4p2B/4P2p/8/n1Nq4/6r1/1RK4R w - -|b1b2 g2c2 b2c2 d3c2
QepbI|1738|reveal|r5k1/pbqrbp1p/1pn1p1p1/4P3/4Q2P/2B2N2/PP3PP1/1BR2RK1 b - -|c6b4 c3b4 b7e4 c1c7 d7c7 b1e4
6igwF|1739|plan|6B1/8/p4Q2/1pP3N1/1P2PK2/3P4/P4r2/6qk w - -|g5f3 f2f3 f4f3 g1f1 f3g4 f1f6
v2F6I|1741|plan|r2q1rk1/pb2n1pp/5p2/3Pp3/3b3B/1BN5/PP3PPP/R2Q1RK1 b - -|b7d5 c3d5 e7d5 d1f3
6DHex|1742|trade|1r3rk1/1p1b1ppp/4pn2/q2p4/1b6/P1N1PN2/1P3PPP/2RQKB1R b K -|d7a4 a3b4 a4d1 b4a5
98F1E|1742|fork|2kr3r/ppp2pbp/2bq4/3N3Q/P1P5/1P2PN2/3P1KPP/2B4R b - -|a7a6 h5g4 c8b8 g4g7 c6d5 c4d5
JwQLs|1742|trade|4k2r/pp2nppp/bq2p3/P2pP3/3b4/1Pr2BP1/R4P1P/1NBQ2KR b k -|b6b3 b1c3 b3d1 c3d1
iHpGq|1743|free|5rkb/7p/1Q1p2pP/3qp3/1B2n3/2N2p2/PP3PP1/5RK1 b - -|d5e6 c3e4 e6g4 e4g3
sbJ3G|1743|mates|8/6p1/6R1/8/1q1p4/2NQ1b2/2PK1k2/8 w - -|g6g7 d4c3 d3c3 b4f4 c3e3 f4e3
cEhGp|1744|reveal|r3r1k1/5p2/p5p1/1p5p/4Np1Q/2P5/PP1q2PP/4R1K1 b - -|d2d8 e4f6 d8f6 e1e8 a8e8 h4f6
mxBMq|1744|plan|1r2r2b/p1p2k1P/2b1p1n1/5pPQ/2Pq4/B2B4/P4RP1/3R2K1 b - -|d4c3 d3f5 e6f5 f2f5
zB0sl|1745|fork|8/pkp5/8/3Pp3/1Q6/2KP4/PP3P2/1b1rn3 b - -|b7c8 b4g4 c8b7 g4d1
PqyeD|1747|mates|6k1/p1p4p/5r2/5p2/6bK/2NBn1P1/PPP4P/R6R w - -|c3d5 e3g2 h4g5 f6g6
zwHMm|1747|fork|2r2rk1/1p4p1/p6p/3N1q2/3Qp3/8/PP3PPP/3R2K1 b - -|f8d8 d5e7 g8f7 e7f5 d8d4 f5d4
BGxSK|1748|fork|8/7B/8/8/2R5/p6P/kq3PPK/8 w - -|h7g8 b2b8 h2g1 b8g8
BKbUG|1749|fork|5k2/1pp1qpp1/p1nb3p/8/3P2Q1/P1P2N1P/1PBNr3/5RK1 w - -|c2d3 e7e3 g1h1 e3d3
J853W|1751|lure|6k1/p3rpp1/7p/2nBP3/8/1P3RP1/1r5P/5RK1 b - -|c5e6 f3f7 e7f7 d5e6
t1tMq|1751|plan|6r1/2pb4/p2p3k/P2Pp2p/1PB1Pr2/2NQ1Nqn/2R5/5R1K b - -|f4f3 d3f3 g3f3 f1f3
OBzYi|1752|skewer|6r1/1p2pq2/1Bp1k3/2P1P2p/7P/3Q4/5PP1/6K1 b - -|g8g4 d3b3 e6e5 b3f7
SwMkg|1753|lure|8/kp4p1/p1q3r1/2P5/1PP4p/4Q3/P3R1P1/6K1 w - -|e3e8 g6g2 e2g2 c6e8
Wt4XJ|1753|skewer|8/3Q3p/1p4p1/p1p4k/3p1r1q/P2P4/1PKR4/8 b - -|f4f2 d7h7 h5g4 h7h4 g4h4 d2f2
ZhmEY|1754|fork|r4kr1/ppp2bpp/2np1q2/2b3N1/4P1P1/2N4P/PB1Q1P2/R4RK1 b - -|h7h6 g5h7 f8e8 h7f6
QUPVu|1755|free|r1bqr1k1/p3bpp1/2p4p/3pR3/6nB/2NB1Q2/PPP2PPP/R5K1 w - -|h4e7 g4e5 e7d8 e5f3
mJmlw|1755|fork|r1b1nrk1/1p3ppp/p1np4/3Np1q1/4P3/1N3P2/PPP1B1PP/R2Q1RK1 w - -|d5b6 g5e3 g1h1 e3b6
0NLYl|1756|trade|8/p1p3k1/1p6/6b1/3P4/1P2r1pP/P2B1nK1/5R2 b - -|g7f6 d2e3 g5e3 g2g3 e3d4 f1f2
MhXJv|1756|fork|2k5/1p3rp1/p2B1n1p/7b/8/2N1RP2/PP3K1P/8 w - -|c3e4 f6g4 f2e2 g4e3
pmTPB|1756|trade|1k3r1r/1bp1q3/pp1p1p1n/3P1QBp/4P3/2N5/PPP3PP/1R3RK1 w - -|g5f6 h6f5 f6e7 f5e7 f1f8 h8f8
39UGQ|1758|mates|2r4k/1pPN2pp/3p4/2bP4/3p3q/1Q3p1n/1B2BPP1/1R3RK1 w - -|g2h3 h4g5 g1h1 g5g2
o3dtg|1758|fork|3r4/p5k1/6pp/2p2p2/4b2P/2P1N1R1/PP1r1PP1/2K2R2 w - -|f2f3 f5f4 f3e4 f4g3
r0SJz|1758|pin|r6r/6pp/3k4/1P1npp2/p7/1pR1BP2/1P4PP/3R2K1 b - -|h8c8 c3d3 d6c7 d3d5
0Sfnx|1759|fork|5rk1/6p1/p3p1q1/1p2P1Qp/1Pp2p1P/P1B3K1/8/3R4 w - -|g3f3 g6c2 d1d7 c2c3
MvSS8|1759|trade|1r3rk1/pp4pp/3N4/4qp2/4Nn2/2P2Q2/PPb2PPP/R3R1K1 w - -|d6c4 f5e4 c4e5 e4f3
dIbf6|1759|pin|8/6pk/p7/1p4p1/4q3/P4RP1/Q5K1/8 w - -|a2b3 g5g4 b3d3 g4f3 d3f3 e4f3
uQcKa|1760|skewer|Q7/8/1PNn1k2/3K4/8/6p1/8/3q4 w - -|c6d4 d1h1 d5d6 h1a8
yl1Wt|1760|trade|5rk1/7p/1pbppqp1/p1n1br2/2P5/1P2BPN1/P4QPP/2RR1BK1 b - -|c6f3 g3f5 f3d1 f5h6 g8g7 f2f6
KnAjW|1762|reveal|4rr1k/p5pp/b7/1q1p1p2/4P3/3p2P1/PPQ1P1BP/2R1R1K1 w - -|c2d3 b5b6 g1h1 a6d3
i5IM9|1762|reveal|2r1r3/3bp2k/p2p3p/2pq4/5Q2/3PB2P/2P3P1/5RK1 b - -|d5g5 f4e4 h7g7 e3g5
8MGcX|1763|free|4rqk1/pppb1pp1/7p/3PN3/4rPP1/P3B2P/1PP2Q2/1K2R3 b - -|f7f5 e5d7 f8e7 d7e5
Kt5M0|1765|mates|4R3/3r1p2/pp1B2p1/2P2k1p/5P2/5K1P/b5P1/8 b - -|b6c5 g2g4 h5g4 h3g4 f5f6 d6e5
t4F4W|1765|fork|r1bq1rk1/ppp2ppp/2np4/4P3/2BP1Q2/5N2/PP3PPP/R4RK1 b - -|c8e6 d4d5 c6e5 d5e6
0FA24|1766|skewer|r3k2r/ppp2ppp/2p2q2/2b5/4P1b1/3P2P1/PPP1Q2P/RNB1KB1R w KQkq -|e2g2 g4f3 g2d2 f3h1
MEgxx|1768|lure|4r1k1/1p1n1p2/p5pp/3q4/3p1P1Q/1P2r1NP/1PP3P1/R4R1K w - -|f4f5 g6g5 h4h6 e3g3
BLiw3|1769|mates|r1b3q1/1p1nb1k1/2n3p1/3NPp2/5P2/Pp5Q/1PPB2P1/2K4R b - -|g8d5 h3h8 g7f7 h1h7 f7e6 h8g8
bDeBp|1770|queen|8/3R4/5Nk1/1pb1Pp2/5P2/6Kp/8/5b2 w - -|d7d5 c5f2 g3f2 h3h2 f2f1 h2h1q
V8gms|1771|plan|3r4/1pp1r1pp/p1kp1p2/4P3/5P2/7P/PPP1R1P1/4R1K1 b - -|d8e8 e5f6 e7e2 e1e2 e8e2 f6f7
5WDDe|1773|mates|r6k/pp4pB/2p3Np/3pr3/3q4/6Pb/PPQ2R2/6K1 b - -|h8h7 g6f8 h7h8 c2h7
vfbNY|1773|reveal|r1b2k1r/ppp3pp/3p4/1Q2n2q/3pP3/8/PPP2PPP/RNB2RK1 w - -|f2f4 e5f3 f1f3 h5b5
6jQHP|1774|fork|r2r4/5k2/p3p1pp/4Pp2/1bP2P2/pb6/4Q1PP/B1R4K b - -|d8d2 e2f3 a8d8 f3b3
SWP8o|1774|mates|8/3Rbr1k/4P1p1/2p3q1/4Q2p/1P1P2NP/6PK/8 w - -|e6f7 h4g3 h2g1 g5c1 e4e1 c1e1
3qgtz|1775|mate|2RQ4/p4pkp/q4np1/1p6/3P4/4PPbP/P5P1/6K1 b - -|a6a2 d8f8
QVpH6|1775|plan|5r2/R7/2k1pPp1/1p1pP1P1/p2K4/2P5/2P5/8 b - -|c6b6 a7e7 a4a3 e7e6 b6a5 e6e7
QrZHh|1775|pin|r2q3k/p1p1bp1p/1p3N1r/5Q2/3P4/1P2P1P1/P1P2R1P/5RK1 b - -|h6f6 f5e5 d8d6 f2f6 d6e5 d4e5
dsfOG|1775|queen|8/PR3p2/4pkp1/r6p/4PP1K/8/5P2/8 b - -|e6e5 f4e5 f6e5 b7b5 a5b5 a7a8q
h0Wu9|1775|pin|r6r/p2k1p1R/1p1pbNp1/2p3P1/2P2K2/8/P3R3/8 b - -|d7c7 e2e6 h8h7 e6e7 c7c6 f6h7
E2NVj|1776|plan|8/2k5/4R3/p7/2N3K1/1P1p4/P7/2r5 w - -|e6d6 c1c4 g4f3 c7d6 b3c4 d6c5
fC4Y5|1776|mate|2Q5/6P1/8/8/pPb1p3/P1k1K2P/8/3q4 w - -|g7g8q d1f3
P71uJ|1779|queen|7k/7P/5PK1/3p4/pP1P4/P1p5/1P6/8 w - -|g6f5 c3b2 f6f7 b2b1q f5f6 b1f1
gMn58|1779|mate|7r/p3k1pp/2Qb4/3Bp3/8/2Nbn3/PP1P1qPP/2BK3R w - -|d2e3 d3c2
1KDEB|1780|plan|8/8/2Q1k1p1/5p2/3KnPr1/8/8/8 b - -|e6e7 d4e5 e7d8 e5e6
hsgfe|1780|pin|2r3k1/3n1ppp/1p6/pR1P4/P1p1q3/2P2NP1/4rPKP/2Q2R2 w - -|f1e1 d7e5 e1e2 e4f3 g2g1 f3e2
KUrV1|1782|pin|5rk1/2q4p/p2pQbp1/3P4/8/1P6/1PP3PP/5R1K b - -|c7f7 f1f6 f7e6 f6f8 g8f8 d5e6
LUwlA|1782|lure|5r1k/pB4pp/8/2p2p2/2Pn4/2Q2PqP/P5P1/4R2K w - -|c3e3 d4c2 e3c5 g3e1
fiVr0|1785|mates|r4n2/1pk3Q1/1pn1Rpq1/7p/4P2P/P1N5/1PP2PP1/2KR4 b - -|g6g7 c3b5 c7c8 e6e8 c6d8 d1d8
zvJBI|1785|trade|r2qkb1r/pb1n1ppp/1pppNp2/7Q/3P4/2NBB3/PPP2P1P/R3K3 b Qkq -|g7g6 e6d8 g6h5 d8b7
ImAR4|1786|trade|r4k1r/4n1p1/3Q1p2/pB6/P7/1p3q1P/1P3P2/K2R3R w - -|d6d8 a8d8 d1d8 f8f7 b5c4 f7g6 h1g1 g6h7
WbUqn|1787|plan|5rk1/1Q5p/p2q2p1/1p6/4p3/4R1PP/PP3P1K/8 w - -|h2g2 d6d2 e3e2 d2e2
zvrgz|1787|skewer|r2b1rk1/pp3q2/2bPp1pp/4n3/3Q1PP1/2N4P/PPP5/2KR1BR1 w - -|f4e5 d8b6 d4d2 b6g1
I0Rj0|1788|pin|r1bqkb1r/ppp2ppp/2np1n2/6B1/4P3/2Q2N2/PPP2PPP/RN2KB1R b KQkq -|f6e4 c3e3 f8e7 e3e4
S4PUi|1788|mates|2k4r/pp4q1/2p1p3/P2pN3/3P4/2P2Q1p/1r6/R4R1K w - -|f1g1 g7g2 g1g2 h3g2 h1g1 h8h1
nc9u8|1788|lure|r1b2rk1/pp3ppp/2p5/3pn3/3N1q2/4RB2/PPP2PPP/R2Q2K1 b - -|c8g4 e3e5 f4e5 f3g4
tR6T1|1788|mates|8/6p1/p1p3rk/2P4p/1P2QP1q/P5rP/3R1RPK/8 w - -|e4e2 g3h3 g2h3 h4g3 h2h1 g3g1
UUUAM|1789|mates|5b2/1pp2k1p/4pB2/p3Kp2/5P2/1PP3PP/P7/8 w - -|f6d8 f8g7 d8f6 g7f6
ybNUS|1789|trade|6R1/3bkP1P/p5P1/1p3r2/2p5/8/PPP1p3/6K1 w - -|f7f8q f5f8 g8f8 e2e1q
S0ACB|1790|free|2k5/1p1b1p2/1q6/3p1N2/p3pQ2/2P5/PP1RK3/7r b - -|h1h2 f4h2 d7f5 h2h8
8AkX9|1792|mates|5rk1/1p1b1rpp/p4R1B/4p3/8/6Q1/P1q3PP/5R1K b - -|d7c6 g3g7 f7g7 f6f8
95qj4|1793|plan|6r1/p7/4k3/2Qpp3/2bP3b/5P2/PP2K3/R4N1r w - -|e2d2 g8g2 d2c3 e5d4 c5d4 h4f6
c0rYo|1796|plan|5rk1/1pp3pp/p2p1r2/3PpPq1/1PP1BnP1/P4PQ1/7P/R4R1K w - -|h2h4 f6h6 a1a2 h6h4 g3h4 g5h4
6CWGD|1797|pin|1k6/1b4r1/r2NpB2/4Pp1p/3p3P/8/5PP1/1R4K1 b - -|g7g2 g1f1 a6a7 d6b7 g2f2 f1f2
H4lQz|1798|reveal|4r1k1/p4p2/1p4p1/2p1b2q/2Q5/3P2P1/1P4B1/R3R2K w - -|h1g1 e5d4 c4d4 e8e1 a1e1 c5d4
NFjo6|1800|plan|r1b1k3/3p1pp1/p1p1pn2/2b5/2P1Pq1P/2N5/PP2BP1P/R2Q1RK1 w q -|h4h5 c5d6 d1d6 f4d6
lZDAL|1800|mate|6k1/3b1ppp/4p3/3p4/1b2n2B/2pBPN2/r1K2PPP/6NR w - -|c2b3 a2b2
pBojV|1800|reveal|7k/1p3prp/3r1p2/p3pR2/P1PqP3/1P1Q4/2P3PP/5R1K w - -|f1d1 d4e4 f5f2 d6d3
kng7B|1801|mates|r3k2r/ppp2pp1/2n4p/2b1pq2/2B5/2PP3K/PP1N2P1/R1BQ3R w kq -|h3g3 c5f2 g3h2 f5f4 g2g3 f4g3
Cuuwu|1803|trade|6q1/1p6/5kP1/P7/5N2/2p1K3/8/8 b - -|g8e6 f4e6 f6e6 e3d3 e6f6 d3c3
Ze1Wt|1803|queen|1R6/6k1/1p1p4/p2Pb1p1/4N1rp/P1PK2P1/1P5P/8 w - -|h2h3 h4g3 h3g4 g3g2 e4g5 g2g1q
oA7dn|1803|mates|5r1r/p1pb2k1/1p1p2pN/3P1pQ1/2PPq1PR/8/P4P1K/7R b - -|e4d4 g5e7 f8f7 e7f7
OzAzg|1804|plan|2rr2k1/pb3pp1/1p2p3/6pQ/3p1qN1/3R4/PPP2P1P/1K4R1 b - -|b7f3 d3f3 f4f3 g4h6 g7h6 h5f3
ZJG1e|1805|mates|3r2k1/p4ppp/1p3n2/8/3qp3/1Qr2b2/PPR1BP1P/4K1R1 w - -|b3c3 d4d1 e2d1 d8d1
jS5Ju|1805|fork|r1r3k1/2q3pp/p3p3/3p4/8/1P1Q3P/P1P2KP1/3RR3 w - -|e1e6 c7f7 f2g1 f7e6
rQQfc|1805|fork|r1b2qr1/pp1p4/3k1p2/2p2Q2/4P3/BP6/P2P2PP/n2K1B1R b - -|b7b6 f5d5 d6c7 d5a8 c8b7 a8f8
OxLCK|1806|pin|b5k1/p5pp/3r4/2qPb3/2P2N2/3Q2P1/PP3RKP/R1B1r3 w - -|f4e6 d6e6 c1g5 e1a1
1mAz4|1808|free|r2k1r2/pp1bp3/2p1p2p/4b1p1/2P2n2/1PN4P/PB3PP1/1B1R1RK1 b - -|f4e2 c3e2 e5b2 d1d2 b2e5 f1d1
9rAvM|1808|pin|r2q1rk1/pb4pp/1p1pN3/n3p3/4P2P/2BB1p2/PPPQ1PKP/3RR3 w - -|g2h3 b7c8 h3g3 c8e6
YFMXk|1808|skewer|2rqk2r/1b3pp1/p3p3/3p3p/3nN3/4PNP1/1PQ3PP/1BR2RK1 w k -|c2d1 c8c1 d1d4 c1f1 g1f1 d5e4
eMvdu|1808|plan|r2q1r1k/pn4pp/2p5/1p1bpp2/1P5b/2PP2N1/P1B1QPPP/R1B1R1K1 w - -|e2e5 h4f6 e5f4 f6c3
SLgU6|1809|fork|2rr4/1b1kp3/p3n1Q1/1p6/1Pp2NP1/P4P2/3qN1K1/2R4R w - -|c1d1 e6f4 g2g3 f4g6
3IVnQ|1811|mates|1nkr1b1r/8/1QR4p/4q3/3pP3/8/1PP3PP/R5K1 b - -|b8c6 b6c6 e5c7 a1a8
uXdlX|1811|fork|2rk1r2/4bp2/3p3p/2qNp3/p3P1QP/2p5/PP1R2P1/1K3R2 w - -|b2c3 c5b5 b1a1 b5f1
lf8DK|1812|lure|r1bq1rk1/ppp2pp1/2nbp2p/3p4/3P2n1/2PBPNB1/PP1N1PPP/R2QK2R w KQ -|h2h3 g4e3 f2e3 d6g3
DK81C|1813|plan|4r1k1/5pp1/1pP1p1np/8/4BP2/8/6PP/2R3K1 b - -|e8c8 c6c7 g6f4 e4b7 c8c7 c1c7
z47iW|1814|pin|3r4/pp5k/7p/5P2/2p5/2P5/PP4R1/6K1 w - -|f5f6 d8g8 f6f7 g8g2 g1g2 h7g7 f7f8q g7f8
zftDA|1814|pin|6k1/2p2ppp/2p5/1p1p2B1/r5q1/1Q4P1/PP3P1P/3R2K1 w - -|g5f4 a4f4 h2h3 g4g6 b3e3 f4e4
zFSUy|1815|pin|2kr4/2p4p/p1n1p1pb/1p2p3/1P2P3/N1P2PP1/PB1r1RKP/R7 w - -|a1f1 h6e3 b2c1 d2f2
vxGJb|1816|reveal|2r3k1/1bq2ppp/pn2pn1b/1p1N4/3P4/1P1Q2PP/P1R1PPB1/4N1K1 b - -|c7d8 d5f6 g7f6 g2b7
zl7p4|1816|mates|r1qb2k1/p2n1rp1/1p2Q2p/3pP3/3P3P/1PP3B1/P1BK2P1/5R2 b - -|d7e5 e6e8 f7f8 e8f8
nWR26|1817|mates|4Q3/8/8/2P3k1/6p1/7P/6P1/2q3K1 w - -|g1h2 g4g3 h2g3 c1f4
oK9IA|1818|mates|4r1nk/p1qr2p1/1p4p1/8/2p1N2R/5QP1/PP5P/5RK1 b - -|g8h6 f3f8 e8f8 f1f8 h8h7 e4g5
055GB|1819|lure|8/6k1/5R2/6p1/4P1Kp/2r2P2/8/8 w - -|g4g5 c3c5 g5h4 g7f6
7Tuxc|1819|lure|r1b1kb1r/p2ppppp/np3n2/2q5/3Q1B2/2P1PN2/PP3PPP/RN2KB1R b KQkq -|d7d6 d4a4 c8d7 a4a6
v0RHI|1819|fork|7r/p1RQ4/1b2P3/2kp4/2p5/2n5/5qPP/R6K b - -|c5d4 d7g7 d4d3 g7h8
1v2aO|1820|plan|3k4/7p/p6p/2PNK3/3P4/2P5/r7/8 b - -|d8d7 c5c6 d7c6 d5b4 c6b5 b4a2
89Zzn|1820|trade|3q1rk1/p1p1bpp1/4bn1p/2p1P3/1r5B/2N3P1/PPPQ2BP/2KR3R b - -|b4d4 e5f6 e7f6 h4f6 d4d2 f6d8
ZXOYK|1820|plan|r1b5/pp3q1k/2n5/5p1p/2pP3P/P1P1P1Q1/2B1KP2/6R1 b - -|c8e6 d4d5 c6e7 d5e6
Wd82X|1821|pin|1r3rk1/bpp1q1pp/p2pb3/P1PB4/5B2/1N6/1PQ2PPP/2RR2K1 b - -|f8f4 d1e1 e7g5 d5e6
Fw81U|1822|mate|8/1b6/1kp1p3/pp2Pp2/5n2/P1P2P2/1PB2K1r/2NRR2r w - -|f2g3 f4h5
yjLXn|1822|fork|2k3rq/1pp1P3/p6Q/P2p3K/2bP4/7p/7P/8 b - -|h8d4 h6e6 c8b8 e6g8 b8a7 e7e8q
TXNQt|1824|free|2Q5/p4pk1/2p3pp/3p4/5q2/6b1/P1BN2PP/4rR1K w - -|c8a6 f4d2 h2g3 e1f1 a6f1 d2c2
sK2PQ|1824|skewer|8/8/4K1P1/4p1R1/8/5rk1/8/b7 b - -|g3f4 g5f5 f4e3 f5f3 e3f3 g6g7 e5e4 g7g8q
BEIHy|1825|fork|8/6kp/2Q3p1/pp6/4pNq1/4P3/1P1r2P1/6K1 b - -|g4g3 c6c3 g7h6 c3d2
OeGpV|1825|skewer|1k1r4/1pq1bp2/p2p3p/3Rpr1P/6pB/1P6/1PP1QPP1/1K1R4 w - -|e2g4 f5f4 g4e2 f4h4
aB5bm|1825|pin|3r2k1/pp5p/6p1/7b/1b2P3/1P1P3P/P2KN3/B4R2 w - -|a1c3 h5e2 d2e2 b4c3
MrIvy|1826|fork|r1b2n2/3k1q2/p4P2/1p1p1Q2/2pP3P/P4RP1/1PP2P2/5K2 b - -|f8e6 f5d5 d7c7 d5a8 c8b7 a8a7
QtKhC|1826|mates|6k1/5Rp1/p1qNp1p1/1p2P3/3P4/Q6P/P3nPPK/2r5 w - -|a3f3 c1h1 h2h1 c6c1 h1h2 c1g1
n7o6C|1826|queen|8/2Q1rk2/4p2p/p1P2p2/Pp1P4/1Pp1P1Pq/7P/5RK1 w - -|c7a5 h3f1 g1f1 c3c2 a5b4 c2c1q
H3RkS|1827|plan|2kr1r2/p2n1p2/1p1P1qp1/2p2n1p/2B2P2/P1P5/1Q5P/2KRBR2 b - -|f8e8 c4a6 c8b8 b2g2 f5d6 d1d6
aInD5|1827|pin|5r1r/ppp3k1/3p4/3Pp3/2P3bq/4Q1RB/PP6/R5K1 b - -|f8f4 e3f4 e5f4 g3g4 h4g4 h3g4
oEmcU|1830|trade|r3r1k1/3n1p1p/1q3np1/1bpP1N2/8/P1B3R1/1P1Q1PPP/2KR4 b - -|e8e5 c3e5 d7e5 d2h6
oeDtq|1830|fork|r2q1r1k/6pp/p2pQbn1/3P4/R4Pp1/1N2B3/1PP3PP/5RK1 w - -|e6g4 d8e8 f4f5 e8e3
GdSY2|1833|mates|r3rk2/pp4pp/1np5/8/4R3/P4P1P/BP3P2/3R2K1 b - -|a8d8 e4f4 f8e7 f4f7
LGKDk|1833|pin|r4r2/1kp2pRp/p4n2/1p4N1/3P4/8/PP3P1P/R5K1 w - -|g5h7 f8g8 g1f1 g8g7
WhBpH|1833|skewer|r5k1/ppq2p1p/2pb2pB/3p1b2/3Pr3/1PP4P/P2Q1PP1/R3RNK1 w - -|d2g5 d6f4 g5f6 f4h6
Xdbgr|1833|fork|1rbr2k1/p3bppp/8/3BpP2/8/4BQ2/PPq3PP/R3R1K1 w - -|e3a7 e7c5 g1h1 c5a7
OdAwn|1834|reveal|5rk1/6pp/1p3p2/3q4/3P4/P3R1PP/1r3B2/2Q3K1 b - -|d5d4 e3e2 b2e2 f2d4
anAWF|1836|mates|2k2b1r/ppq3pp/5n2/4pb2/Q1n5/2PrBN1P/PP1N1PP1/2KR3R w - -|a4c4 d3c3 c4c3 c7c3 b2c3 f8a3
fNzYL|1836|reveal|6k1/4qpb1/b2p3p/p1pnnPp1/PpP5/1P1B2NP/2Q2KP1/2B1R3 w - -|c4d5 e5d3 c2d3 e7e1 f2e1 a6d3
hdHRC|1836|reveal|r1bqk2r/pp1pbppp/2n2n2/2pN2B1/2P5/8/PP2PPPP/R2QKBNR w KQkq -|d1d2 f6d5 c4d5 e7g5
dudR0|1837|reveal|r3kb1r/pp2pppp/2p5/3n2B1/3q4/3B1Q2/P1P2PPP/3R1RK1 b kq -|h7h6 d3g6 f7g6 d1d4
Z1f7C|1839|fork|5rk1/p5pp/2nQ2b1/2P3B1/3p4/1P3N1P/P1q2P2/4R1K1 b - -|f8f3 d6d5 g8h8 d5f3
kwdGz|1840|plan|6qk/1p2r1p1/p2p2p1/2p1b3/P1P1N1Q1/4B2P/1P4K1/8 b - -|g8e6 g4h4 h8g8 e4g5 e5f6 h4h7 g8f8 g5e6
oSRb7|1841|plan|1r1R4/7P/1P2k1n1/5pp1/2n1p3/6K1/8/3R4 b - -|b8d8 d1d8 c4b6 d8g8
fSPaA|1842|reveal|2r3k1/4nppp/p1p1p3/1pPr4/1P1N4/P3P3/5PPP/3R1RK1 b - -|e6e5 d4c6 c8c6 d1d5 e7d5 f1d1 c6e6 d1d5
BjgUQ|1844|mates|5r2/3Q1pk1/3PpR2/4q3/6p1/P5R1/5PPK/8 w - -|f6e6 f8h8 h2g1 e5a1 e6e1 a1e1
cNJbX|1847|mates|1r2r1k1/p2q1pbp/6p1/4n3/5Q2/2N3Pb/PPP2PBP/R1B2RK1 w - -|f1d1 d7d1 c3d1 e5f3 f4f3 e8e1 g2f1 e1f1
uezEn|1847|lure|5rk1/p1r4p/1p4p1/4QpN1/2q1p3/P5P1/1P2PPBP/5RK1 w - -|g5e6 c7e7 e5d4 c4e6
iZ2OU|1848|mates|R1b2rk1/1p3pb1/3p2p1/3pp1q1/1PP1Pn1p/1NN1BPn1/5RPP/3Q1B1K w - -|h1g1 f4h3 g2h3 g3e2 g1h1 g5g1
A9a7g|1849|trade|r4rk1/1pp1bppp/p1q5/5b2/3NN3/3Q4/PPP2PPP/3RR1K1 b - -|f5e4 d4c6 e4d3 c6e7
rktYy|1849|mates|4B3/p1p3pk/7p/K1N2b1Q/1P6/Pn2q3/RB1r4/7R w - -|c5b3 e3b6 a5a4 b6a6 b3a5 f5c2
XfWpT|1850|skewer|r4rk1/1pqb1ppp/p3pn2/8/7Q/2NBB3/PPP2PP1/R6K b - -|c7e5 e3d4 e5h5 d4f6 h5h4 f6h4
atS6e|1850|mates|rn2k3/2pb1p1p/p2p3n/1p1P1P2/4P3/2QB1N1q/P1P2Rr1/R2K4 b q -|g2f2 c3h8 h6g8 h8g8 e8e7 f5f6 e7f6 g8g5
3YPUr|1851|fork|r1b2rk1/pp1p2Bp/2pPp3/5p2/N1P2n2/1P3N1P/P1q3BK/4R1Q1 b - -|g8g7 g1d4 f8f6 d4f4
FQVMe|1851|queen|7r/7P/4k1K1/B4p2/8/3p1P2/8/8 b - -|e6d5 g6g7 h8b8 h7h8q
eOWcW|1851|queen|8/5n1P/8/6P1/8/1ppk4/2N5/1K6 w - -|g5g6 d3d2 c2a3 c3c2 b1b2 c2c1q
kYQrN|1851|lure|5k2/3R2p1/5p2/1r1Bp2p/1P1n3P/6P1/5P2/6K1 w - -|g1g2 f8e8 d7g7 b5d5
ApM89|1852|fork|2kr1b1r/pp2p1pp/2p2p2/4NB1b/2P2B2/2K5/PP3PPP/R7 b - -|c8b8 e5c6 b8a8 c6d8
eYBFg|1853|mates|2b3k1/1p5p/6p1/3p2PP/Q1p5/1p6/1Pq2r2/1KR5 w - -|c1c2 f2f1 c2c1 c8f5 b1a1 f1c1
p2bt1|1853|mates|5Q2/p4p1p/5p1k/4p3/1P4P1/P4Pq1/3r4/5R1K b - -|h6g5 f8g7 g5f4 g7h6
FqSVe|1854|queen|1bR4R/1k6/p7/7P/P7/8/1rp2PK1/8 w - -|h5h6 b8c7 c8c7 b7c7 h6h7 c2c1q h8c8 c7c8
k0Akb|1854|mate|r3k2r/ppqbbp2/5n2/2pp1PN1/6n1/P1PPB3/1P2B2N/R2Q1RK1 w kq -|h2g4 c7g3
DG5XI|1855|queen|6k1/q4pbp/3P2p1/1pp1P3/4N3/8/1P1QRKPP/r7 b - -|g7e5 d6d7 e5d4 d2d4 c5d4 d7d8q
N2do8|1855|free|Q5k1/2q2p1p/bp2p1p1/p3P3/5n2/1N6/PP4PP/1B1rR1K1 b - -|g8g7 e1d1 a6b7 a8d8
kQQHx|1855|trade|2q2rk1/4ppbp/3p2pP/6P1/1p3P2/2nQ2B1/P7/K1R4R b - -|c3b5 h6g7 c8c1 h1c1
NSjAO|1856|plan|7Q/p2R1pp1/4pk1p/7P/8/2P1KN2/1q3Pn1/3R4 w - -|e3e4 b2e2 e4d4 e2d1 d4c5 d1d7
dLFY8|1856|mates|1kb2b1r/pnp2ppp/Bp1q1n2/8/1P6/P1N1BQ2/5PPP/3R2K1 b - -|d6e5 f3b7 c8b7 d1d8 b7c8 d8c8
nsV6r|1856|mates|8/6pk/7p/6P1/5P1P/6QK/8/7q w - -|h3g4 h6h5 g4h5 h1d1 g3f3 d1f3
1sU57|1857|plan|r1bq1r1k/ppp1b1p1/7p/4Bp2/2B3nP/2N1P3/PPP1QPP1/R3K2R w KQ -|e5d4 c7c5 d4g7 h8g7
CVldl|1857|lure|r3r1k1/p1pq1ppp/1p1p4/2bP4/1nQ1p3/4P1PP/PP1P1PB1/R1B2RK1 w - -|g2e4 b6b5 c4b3 e8e4
W2TJf|1857|lure|2r1b2k/6p1/p6p/1p1p1Q2/3q1P2/3N2PP/PPr5/1K1RR3 b - -|h8g8 e1e8 c8e8 b1c2
4ptJW|1858|trade|2kr2nr/1pp2pbp/p1B3p1/8/3N4/2N1B2b/PPP1QPqP/R3KR2 b Q -|g7d4 c6g2 d4c3 b2c3
IWwhV|1858|trade|2rq1rk1/p3nppp/1p2p3/8/3N4/2R1Pb2/PP3PPP/3Q1RK1 w - -|c3c8 f3d1 c8d8 f8d8 f1d1 e6e5
bk8JD|1858|pin|1R3bk1/pp1q1p1p/6p1/5b2/8/3nBN2/PP4PP/3R2K1 b - -|b7b6 e3h6 d7d6 b8f8 d6f8 h6f8
OCFNG|1859|lure|3r1rk1/ppp2ppp/3b4/8/2QP4/1PB2qPP/P4P1K/4RR2 w - -|e1e3 d6g3 f2g3 f3e3
Wf6J8|1859|fork|7B/k4p2/4p1p1/n2pP3/2pP1P2/p1P5/1q1K4/2RQ4 w - -|d1c2 a5b3 d2d1 b3c1 c2b2 a3b2
tOydy|1859|lure|3q1rk1/3b1ppp/1r1p4/2p3P1/1pB1PP1b/1P5P/P2Q4/B1KR3R b - -|d7e6 d2b2 f7f6 c4e6
GKqUu|1860|skewer|3r4/4kp2/6p1/3PK1Pp/p1r5/4B3/P4P2/1R6 b - -|c4c7 e3b6 c7c8 b6d8
ppr3j|1860|mates|8/6pk/7p/p2R1P2/5K2/3Q1PP1/P7/2q1r3 w - -|f4g4 c1g5 g4h3 g5h5 h3g2 h5h1 g2f2 h1g1
cPay4|1861|fork|2rqR1k1/1p3ppp/5n2/pN6/P7/1Q5P/1P1b1PP1/3R2K1 b - -|d8e8 b5d6 e8e2 d6c8
3p5fm|1862|reveal|r1q1k2r/5ppp/p1pb2b1/P2pN3/QP2nBP1/5P1P/8/RN3RK1 b kq -|e4f6 e5g6 h7g6 f4d6
GRhtX|1863|fork|r2qk2r/bpp2ppp/3p4/p2Pnb2/2P2N2/P1N3P1/1P3P1P/R1BQK2R b KQkq -|e5c4 d1a4 e8f8 a4c4
m76G2|1863|lure|8/p6p/1p1k4/2pB2p1/2K2p2/P5P1/7P/8 w - -|g3f4 b6b5 c4b5 d6d5
snWwZ|1863|pin|r6k/3n1r2/2p1Rq2/1p6/p2P4/P1P3B1/Q4PPP/6K1 b - -|f7e7 g3e5 d7e5 e6f6 e5g4 f6e6
or8ht|1864|mate|r2q1rk1/pb1nb2p/1p2p1B1/3p3Q/3B1P2/2P5/PP4PP/R4RK1 b - -|h7g6 h5g6
20WHP|1865|plan|8/8/R3K1kp/5p2/2r2P2/P7/7P/8 b - -|c4f4 e6e5 g6g5 a6g6 g5g6 e5f4
qJKSH|1865|lure|2krr3/pp2q1b1/4p2p/3p2p1/3p2Q1/1P1P2P1/PBP2P1P/R3R1K1 w - -|b2d4 h6h5 g4h5 g7d4
BnwQY|1866|trade|rn4k1/ppp3p1/3q3p/2pP4/2B1prbP/8/PPPNQPP1/R3K2R w KQ -|d2e4 g4e2 e4d6 e2c4 d6c4 f4c4
GZHES|1868|trade|3r2k1/2p2pp1/p6p/1p1q4/1P1Bn1P1/2PP1Q1P/8/3R2K1 b - -|c7c5 d3e4 d5b3 b4c5
cDz93|1868|fork|6k1/2r1bp1p/BR2p1p1/3p4/P2Pn3/4P2P/5PP1/1RrN2K1 w - -|a6e2 e4c3 b1c1 c3e2 g1f1 e2c1
gKNEz|1868|trade|r2q1rk1/ppp2pbp/3p1np1/3P2B1/3QP3/8/PP3PPP/2KR1B1R b - -|f6e4 g5d8 g7d4 d1d4
jrEd4|1868|mate|rn2k3/pp3pp1/2p1p1r1/7p/3P4/3B1N1q/PPPNQn2/R4RK1 w q -|d3g6 h3g3
r9iu6|1868|reveal|2kr4/1pp1n2p/2np1B2/p4p2/5P2/1PQB4/q1P3rP/2KRR3 b - -|e7d5 d3f5 c8b8 d1d5
qjTeu|1870|mates|5rk1/Q4Rbp/1p2P1p1/2p5/4p3/2q4P/P5P1/7K b - -|e4e3 f7f8 g7f8 a7f7 g8h8 f7f8
tjt4K|1870|pin|R2bk2r/1p1q1ppp/4p1n1/2NpP3/3P2P1/4BQ2/6PP/6K1 b k -|d7c6 e3g5 e8g8 a8d8 f8d8 g5d8
ugI6v|1870|reveal|2b2rk1/1p3p1p/4r1p1/pR1Nb3/2P2p2/P2Q1R1P/6PK/4q3 b - -|f8d8 d5e7 e6e7 d3d8 g8g7 d8e7
MnNfv|1871|reveal|5r1k/p1p1qpp1/1p5p/1r2PR2/3P2Q1/7P/P5P1/5RK1 b - -|e7d7 e5e6 d7e6 f5b5
f3nc9|1872|mates|3r2k1/Qp3ppp/4b3/pr2P3/6PP/p4N1B/2P5/2K4R w - -|h1d1 b5b1 c1b1 d8d1
rtjF7|1873|mate|7r/ppr3RP/4pp1B/5k2/7R/P1pP4/2K5/8 b - -|h8h7 h4h5
EQ2Qf|1877|mates|8/2pr3p/p1p1kBp1/4P1P1/2P1b3/R4n2/PR3P1P/6K1 w - -|g1f1 d7d1 f1g2 d1g1 g2h3 e4f5
vxxgR|1877|mate|8/3k1p2/1p4p1/p2P2P1/Pq1QKP2/8/8/8 w - -|e4e5 b4e7
gufPw|1878|mates|r2q1k1r/2pbp1b1/2B1pnQ1/3p3p/3P4/4BN2/PPP2PPP/2KR3R b - -|d7c6 f3g5 d8e8 g5e6 f8g8 g6g7
iGRw2|1878|mates|r6r/5pkp/p5pR/1p2PbQ1/2p5/4p3/PPPqB1PP/R1N3K1 w - -|h6h4 d2e1 e2f1 e1f2 g1h1 f2f1
BLUh6|1879|skewer|6B1/1b4pp/1b6/pPk5/P3pPPB/3p4/3K4/8 b - -|h7h6 h4f2 c5d6 f2b6
nRb29|1879|mates|2r3rk/pp1R1p1p/4pP1Q/6pP/2P5/5q2/3R4/6K1 b - -|c8c4 h6g7 g8g7 d7d8 g7g8 d8g8 h8g8 d2d8
tL2AT|1879|fork|r5k1/p2Q2pp/2n5/2qpPp1P/8/5K2/P5P1/R4R2 w - -|f1c1 c6e5 f3e2 e5d7
IGn4S|1880|lure|r2nk2r/ppp2ppp/8/4Nb2/8/2n2B2/PBP3PP/R3K2R b KQkq -|c3e4 g2g4 f5e6 f3e4
RnUW1|1880|plan|3r4/2N2pkp/Pp4p1/8/1P1pb3/8/1r4PP/R5RK b - -|d8d7 c7e8 g7h6 e8f6 d7a7 f6e4
A2gLq|1881|lure|6rk/pp5p/2p2p2/2b5/5B2/5Q1P/PPq3P1/2R4K b - -|c2f5 g2g4 f5e6 c1c5
HtB3F|1881|plan|1r1q1rk1/p1p2ppp/2pb1n2/3pR1B1/8/3P1Q2/PPPN1PPP/4R1K1 w - -|g5f6 d8f6 f3f6 g7f6 e5e2 b8b2
Rrr4S|1882|mates|5r1k/7p/P2q2p1/8/P1Qp3b/5PP1/1R1B1K2/8 w - -|a6a7 d6g3 f2e2 g3f3
0Mx4J|1883|fork|r2q1b1r/pp2pkp1/2n2n1p/2p5/3P2b1/1QPB1N2/PP3PPP/R1B1K2R b KQ -|e7e6 b3b7 f8e7 b7c6
5AAws|1883|reveal|3r1r1k/p1pq3p/1p2p3/4Q1NP/5p2/3P2R1/PP3PP1/1K6 b - -|d7g7 g5f7 f8f7 g3g7
dZLon|1883|mates|1r4r1/7k/3pq2p/2p2R2/2P1PpP1/Pp3P2/1Q3K2/7R b - -|e6c4 h1h6 h7h6 b2f6 g8g6 f5h5
mFor7|1883|plan|rnb2r2/pp4p1/1n2Nk2/2p1P3/6Q1/3q4/P4KPP/R1B4R b - -|f6e5 c1f4 f8f4 g4f4
MvX5I|1884|plan|7k/p3q1p1/7p/2pB4/2P1NP2/3p2PQ/Pr5P/4bK2 w - -|f1e1 b2e2 e1f1 e2e4 h3c8 e7e8 c8e8 e4e8
o8gTQ|1884|lure|1rb2rk1/ppN2pbp/6p1/4N1B1/2P1n3/8/PP3PPP/3RK2R w K -|g5f4 g6g5 f4e3 g7e5
gFTEK|1888|queen|r3k3/p3P1pp/8/1P2b3/6rB/PK6/6P1/5R2 b - -|a8b8 f1f8 e8d7 f8d8 b8d8 e7d8q
DIvkI|1889|lure|rnbq2r1/4nQ2/pp1kpBp1/2p5/2B5/2PP1N2/P4PPP/bN3RK1 b - -|d8f8 f6e7 f8e7 f7g8
8Fcqc|1890|mate|8/6kp/2p1Q1p1/P2p1r2/4p3/8/1PP2qP1/R3R2K w - -|e1g1 f2h4
aJFlP|1890|plan|r3q1k1/2Q2pb1/2pN2p1/4p2p/r3P2P/1R2P1P1/1P6/1K3R2 b - -|e8e6 f1f7 a4a1 b1c2 e6b3 c2b3
CRnLB|1891|free|8/2p5/8/2bP1pkp/3R4/6P1/5RK1/2r5 w - -|d5d6 c5d4 d6d7 d4f6
NVU1S|1891|reveal|1r3rk1/p2Q1pp1/8/2pN3p/2Pq4/6P1/PP3RKP/8 b - -|b8b2 d5e7 g8h7 d7d4 c5d4 f2b2
tiuvE|1891|plan|2r2rk1/pp3ppp/1n2p3/1P1p1n2/1Q1P1q2/P4N2/3N1PPP/2R1R1K1 b - -|c8c7 g2g3 c7c1 g3f4
wS1Xf|1891|fork|3R4/6p1/p1k5/1p1n1K1p/1P5P/6P1/P3P3/8 w - -|d8g8 d5e7 f5g5 e7g8 g5h5 g8e7
wRyZo|1892|mate|rn1q3r/1b1pkppp/p2Npn2/8/1P2P3/P1N1QP2/2P3PP/R3KB1R b KQ -|e7d6 e3c5
STSPY|1893|free|r1r3k1/pp1n3p/5n2/1pPp2P1/P7/3B1R2/N4KPP/2R5 b - -|d7c5 g5f6 c5d3 f3d3
UOV3f|1893|queen|8/6pk/7p/1QpP4/4P3/5PK1/1p4R1/4q3 w - -|g3h3 e1h1 h3g3 b2b1q b5b1 h1b1
rLetJ|1894|skewer|1k1r4/ppb5/8/5B2/1PRP4/P3PP1p/7r/3R1K2 w - -|c4c2 h2h1 f1e2 h1d1 e2d1 h3h2 c2h2 c7h2
ieno8|1896|mates|2k5/1pp3pp/P2p4/P2Qp1q1/2Pb4/7P/r5P1/1R5K b - -|b7a6 d5e6 c8d8 b1b8
nQyAn|1896|reveal|2br2k1/2R2pp1/pQ1p1P1p/1p1P4/4q3/1P5P/PB4P1/6K1 b - -|e4b1 c7c1 b1b2 b6d8
sebMX|1896|reveal|2r4r/pb2k3/1p3p1p/2n1p3/2B1P3/5P2/PPPR2PP/2K3NR w - -|b2b4 c5e4 f3e4 c8c4
CBtzb|1897|plan|3r2k1/2q2r1p/p1b1p1p1/1pB1P3/P1p2P2/7R/2P1Q1P1/6KR b - -|c6g2 c5d6 c7b7 e2g2
CMtAN|1897|pin|4r1k1/p4ppp/2n5/8/2q5/P1B2N2/1P1RNPPP/4K2R w K -|f3d4 c6d4 c3d4 e8e2
vZjGZ|1897|pin|r4rk1/pp1n1pp1/2pq3p/3pN3/3P1n2/2N3K1/PPP1BP2/R2QR3 w - -|g3f4 f7f6 f4e3 f6e5
crhDT|1898|plan|6k1/1q5p/4pNp1/4Pp2/2pP1Q2/5b1K/2r5/6R1 b - -|g8f8 f4h6 b7g7 f6h7
jU7of|1898|mates|6K1/8/6pk/7p/3R3P/5rP1/8/8 b - -|f3g3 d4d7 g6g5 d7d6
T952y|1899|mate|r1b2rk1/pp3ppp/2P2p2/8/3P4/2q5/P3KPPP/R2Q1BNR w - -|g2g3 f8e8
YlbXR|1899|pin|6r1/1p5q/kP2R1N1/p2pP1Qp/2pP3P/N1P4K/6P1/3n4 w - -|g5g3 h7d7 h3h2 d7e6
5WpAj|1900|mates|3r2k1/pp3ppp/2b5/5P2/4rQ1n/1PN3Pq/P3NR1P/R1B3K1 w - -|c3e4 d8d1 f2f1 h3g2
LXRix|1901|fork|2n3k1/1R4p1/Q3p2p/p3N1r1/3q1n2/6PP/P4P2/1R4K1 w - -|e5f3 g5g3 g1f1 g3f3
N1NeM|1902|pin|4r1k1/3p2pp/1p1rp2q/p2PQp2/2P2P2/1P2K3/5P1P/R5R1 b - -|h6f6 e5f6 e6d5 f6e5 e8e5 f4e5
zBFvU|1902|plan|5r1k/p5n1/1p5p/3p2p1/3P2K1/P7/1P3PPP/R3R3 w - -|e1e7 f8f4 g4h3 f4h4 h3g3 g7f5
5lGb1|1904|skewer|6k1/2qn1pp1/3Np2p/p1rnP3/3Q3P/8/3B1PP1/1R4K1 b - -|d5e7 b1b7 c7c6 b7d7 c6d7 d4c5
P6Dyl|1904|reveal|r3r1k1/bpp2pp1/p3pqbp/P2pn3/1n4P1/2PP1N1P/1B1N1PB1/R3QRK1 w - -|c3b4 e5f3 d2f3 f6b2
t7XOY|1904|fork|2r5/p2k1ppp/1p2p3/3p4/n1r2P2/2PN2P1/P2K3P/2R4R b - -|a4c3 d3e5 d7d8 e5c4 c3a2 c1a1
zMSKV|1905|fork|r4rk1/2p3pp/p7/1p2p3/4P2q/1P3P1P/1PPQ3K/R5R1 b - -|f8f3 d2d5 g8f8 d5a8 f8f7 a8d5
5gTkX|1906|pin|r1b1k2r/pp3ppp/5n2/1Bpq4/8/4PNP1/PP3PP1/R2QK2R b KQkq -|c8d7 d1d5 f6d5 b5d7
7oKVB|1906|pin|r1bq1rk1/ppp1b1pp/2n2p2/3n4/2Bp4/2P2N2/PP1B1PPP/RN1QR1K1 b - -|d4d3 d1b3 g8h8 c4d5
arGDy|1907|fork|8/3k1p2/pp2p3/3r2P1/PPR2K2/2P5/8/8 w - -|c4d4 e6e5 f4e4 e5d4
decK8|1907|queen|8/R7/1k3p2/8/P3P3/5n1P/2R1Kpr1/8 w - -|e2f1 f3h2 f1g2 f2f1q
8TvIl|1908|mates|5rk1/p4pp1/4pn1p/1Nq5/6n1/2P3P1/PP2QPP1/1B1RR1Kr w - -|g1h1 c5h5 h1g1 h5h2 g1f1 h2h1
LJFBW|1908|lure|8/ppNR1kp1/2p2n1p/5Q2/8/1P6/Pq2r1PP/7K b - -|e2e7 f5e6 f7g6 d7e7
f1HZN|1908|plan|r2qr3/ppp2bQ1/2nk4/3pp3/3P4/P1P1P3/1P1N1PP1/R3K2R b KQ -|e8h8 h1h8 d8h8 g7f7 a8f8 f7g6
wjjSK|1909|fork|rnbq1rk1/pp3ppp/5b2/8/2pP1N2/5N2/PPP1BPPP/R2Q1RK1 w - -|e2c4 d8c7 f4h5 c7c4 h5f6 g7f6
HHgsW|1911|reveal|r1b1r1k1/p4p2/4pB2/3nP2p/8/2qB3Q/P4PPP/4RK2 b - -|d5f4 d3h7 g8h7 h3c3 c8a6 f1g1
N5WGb|1911|fork|2k1r3/2p2p2/1bN2P1p/3P4/7p/3r3P/6P1/R4R1K b - -|d3d5 c6e7 c8d7 e7d5
z1o2I|1911|pin|8/1R4bk/8/2N2p2/p7/4PK2/r4P2/8 b - -|a4a3 c5e6 h7g6 e6g7 a2b2 b7a7
8tdDY|1912|skewer|r3kb1r/1p3ppp/pqn1p3/3n4/3P2b1/5N2/PPQNBPPP/R3BRK1 b kq -|c6d4 c2a4 d4c6 a4g4
F4WKQ|1913|free|4q2k/pp4p1/8/3Q3N/8/7K/PP1p1P1N/4n3 w - -|d5d2 e8h5 h3g3 h5h2 g3h2 e1f3 h2g2 f3d2
SLR3a|1913|mates|6k1/pp2b1P1/4p2p/2qpP3/5QR1/5P2/r5PK/2r2R2 b - -|c1f1 f4f7 g8f7 g7g8q
6zi9K|1914|lure|r1bq1r1k/ppp2p2/1b3n1p/4N3/3P3Q/2PB4/PP3PPP/RN4K1 b - -|f6g8 e5f7 f8f7 h4d8
Pvibl|1914|plan|5r2/1q3pkp/6n1/8/8/2Q5/6PP/2B2RK1 b - -|g7g8 c1h6 f7f5 h6f8
zfj72|1914|pin|r2qr1k1/pp2b1p1/2n1pnQp/3p4/3P1NPB/2N2P2/PPP4P/R3K2R w KQ -|f4e6 e7f8 e1c1 e8e6
k7twZ|1915|fork|r1bqk2r/pppp1ppp/1b6/n1nP4/2BNp3/2P5/PP2QPPP/RNB2RK1 b kq -|e8g8 b2b4 a5c4 b4c5
9Lg6A|1916|plan|5Q2/1p6/1qpNp1r1/5p1k/1P5P/2p3P1/5P2/R5K1 w - -|d6f7 g6g3 g1h1 b6f2 f8h8 h5g4
Bcegf|1916|fork|6r1/1p1k1p2/p2pb3/4p2p/P1N1P3/5qp1/2PQ4/5BK1 b - -|g3g2 c4e5 d7c7 e5f3 g2f1q g1f1
7LIeP|1917|reveal|2rr2k1/p4ppp/1pb1pn2/8/3q4/P1RBN3/1P3PPP/3Q1RK1 b - -|c6a4 d3h7 g8h7 d1d4 d8d4 c3c8
WDco0|1917|mate|r2q4/2pbr3/p1n1kBQ1/bp1pPp2/3P4/2P5/PP3PPP/RN3RK1 b - -|d8g8 f6g7
4KAyF|1918|mates|r4r1k/1pp3p1/p1q1N1np/3pBb2/P2P4/2P4P/2PQ2P1/4RRK1 b - -|c6e6 d2h6 h8g8 h6g7
kq7Iq|1918|mate|2Q5/1R6/p5pk/2R5/1P3n2/4p3/P5r1/5K2 w - -|f1e1 g2g1
ujjKU|1918|pin|2r1k2r/pp1bbpp1/5q2/1B1P4/1Q5p/1KP5/PP4PP/R3R3 b k -|c8d8 d5d6 h8h5 e1e7 f6e7 d6e7
LTQwy|1919|lure|8/3b2k1/p4pp1/7p/1P2PQ2/P5P1/5PKP/3q1B2 w - -|e4e5 d7h3 g2h3 d1f1 h3h4 g6g5 f4g5 f6g5
ZaHTp|1920|lure|3r1rk1/pbp3bp/1p4p1/5Pq1/1PP5/8/PBQN2PP/R3R1K1 w - -|d2e4 b7e4 c2e4 g7b2
fHVMf|1920|lure|r2q1rk1/pp2ppbp/6p1/2pn4/6b1/2P2N2/PPB3PP/RNBQ1RK1 w - -|b1d2 d5e3 d1e2 e3c2
8DhRS|1921|trade|1r1qk1r1/pb3p2/4pn2/1p4B1/1bpP3P/2N3Q1/1P3PP1/R3KB1R w KQ -|g5f6 g8g3 f6d8 g3c3
K1UJR|1921|skewer|1rb2r1k/p3p1bp/1qp1N1p1/8/2Q2P2/2P4P/PP4P1/R1B2RK1 w - -|g1h2 c8a6 c4e4 a6f1
YuX72|1923|mates|r1b1rk2/pp6/2np2Q1/3q4/8/2P5/PP2BpP1/R4K1R b - -|c8f5 g6f6 d5f7 h1h8
uDnlN|1923|trade|3r1rk1/p4p1p/1pQP2p1/1R3q2/3R1b2/4B3/P4P1P/7K b - -|d8c8 b5f5 c8c6 f5f4
8xbju|1925|mates|k7/p5Rp/2p5/2P5/R4P1P/2K2b2/P5p1/4r3 b - -|g2g1q g7a7 a8b8 a7a8 b8c7 a4a7
LZleH|1925|queen|k2r4/B1R1n1p1/1PP2b2/4p3/p6p/7P/1P3P2/6K1 b - -|d8d6 c7c8 e7c8 b6b7 a8a7 b7c8q
nPYTn|1925|mates|6k1/3N1p1p/4p1p1/1p1pQn2/3P4/1Pq4P/5PPK/8 b - -|c3d4 e5b8 g8g7 b8f8
AD4zJ|1926|trade|3rk2r/1p1q1p2/p1p2p2/2b1nP2/Q3P3/2N4P/PP2B1P1/2R2R1K w k -|c3d5 c6d5 a4d7 e5d7
CqazF|1926|plan|8/8/r5p1/pk6/2R5/3KP2P/8/8 w - -|d3c3 a6c6 c4c6 b5c6
aUC9S|1926|skewer|rn3k1r/pb3p2/1p1q4/2p2Q2/3P1R2/2P4P/PP4P1/5RK1 b - -|b7d5 f5c8 f8e7 c8h8
fjHX1|1926|free|4r1k1/2p4p/pp4p1/3q4/P2BrQ2/1P6/2P3PP/R1R3K1 w - -|f4c7 d5d4 g1h1 d4a1 c7c4 e4c4
JQpgA|1927|skewer|8/2R4P/8/7r/4p1k1/2p5/1b3P2/4K3 b - -|g4g5 c7c5 g5g6 c5h5 c3c2 h5c5 g6h7 c5c2
PqyML|1927|lure|2kr3r/p6p/Pppbpp2/6p1/3Pq1b1/2P2NP1/1P2BP1P/R2Q1RK1 w - -|d1d3 e4d3 e2d3 g4f3
T8Jsf|1927|fork|8/6RR/6p1/3p4/2b2k2/4r3/2K4P/8 w - -|g7g6 c4d3 c2d2 d3g6 h7h4 f4g5 h4d4 e3e5
1qm1m|1928|pin|r1bqk2r/ppp1ppbp/2n3p1/1B1Nn1B1/5P2/8/PPP3PP/R2QK1NR b KQkq -|e5d7 b5c6 f7f6 c6d7 d8d7 g5h4
2WPkK|1928|mates|2r1k3/1N1r2bp/R2B2p1/4P1P1/3p3P/Q2P1q2/2P4R/5K2 w - -|h2f2 f3h1 f1e2 c8c2
H7Wt3|1928|mate|2R5/k1p5/p3p3/1pK1q3/5n2/6Q1/P5P1/8 w - -|c5c6 e5d6
04cDV|1929|mate|r4k1r/pp2Bppp/4nq2/1B6/8/2b3QP/P4PP1/3R1RK1 b - -|f8e7 g3d6
A76Vy|1929|mates|r4rk1/pp2b2p/b3p3/3pN2Q/Pn1qP3/8/1P4PP/RBB1R1K1 w - -|c1e3 d4e3 e1e3 f8f1
F05i9|1929|mate|rn1RQbnr/p3p1kp/1p2bqp1/2p1B3/8/2N5/PP3PPP/2K2B1R b - -|e6d7 e8f8
g28pT|1929|reveal|r1b1k2r/p2n1ppp/1q2p3/1B1nP3/3P4/1QB2N2/5PPP/R3K2R b KQkq -|d5c3 b5d7 e8d7 b3b6 a7b6 a1a8
7mWz8|1930|trade|r2q1rk1/ppp2ppp/3p1n2/4p1B1/2BnPPb1/2P5/PP1Q2PP/RN3RK1 b - -|f6e4 g5d8 e4d2 b1d2
EdLbV|1930|plan|r4r1k/1np1q3/1p1b4/1B2P1pp/1P3p2/P2R1P2/2Q3PP/4R1K1 b - -|d6e5 d3d7 e5d4 g1f1 e7d7 b5d7
0oBJd|1932|mate|8/2p1n2k/3p2pb/Q2Pp1qp/N3P1b1/BP6/4N3/3KR3 w - -|a3c1 g5c1
TKpwM|1932|queen|5r2/pp1k4/3PP2p/6p1/5QP1/1Pr5/7P/q4BK1 b - -|d7e8 d6d7 e8e7 f4f8 e7f8 d7d8q
MnoAr|1933|lure|6r1/5p1k/pp3Ppp/1p2p3/4b1Q1/6R1/PPq3PP/3R3K w - -|g3h3 e4g2 g4g2 c2d1
YZZGu|1933|plan|3r2k1/p7/2n3q1/8/3PNR2/8/PP1K2P1/5R2 b - -|c6d4 f4g4 g6g4 e4f6 g8f8 f6g4
2O6i3|1934|mates|7k/2N2R1p/6p1/4b1Bn/8/r2n3P/6P1/2R3K1 b - -|d3c1 f7f8 h8g7 c7e6
KyvoV|1934|mate|r2q1b1r/ppp1p1p1/3k1n2/2nP1Q1b/5B2/6PB/PPP2P1P/RN2K2R b KQ -|e7e5 f5e5
G8wVs|1935|trade|1k2r3/1ppqP3/7p/p2pR1p1/bP1Q2P1/P1P5/3N2P1/2K5 w - -|d2c4 d5c4 d4d7 a4d7
Y2nzJ|1935|mates|5nk1/p1P2p2/6p1/2Q4p/4PPb1/P1RP2P1/2R4K/1r3r2 w - -|h2g2 g4f3 g2h3 f1h1 c2h2 h1h2 h3h2 b1h1
ZTPYH|1937|mates|r5k1/r3q1p1/4pPp1/3pQ3/2pP1P2/2P2K2/1P5R/7R b - -|e7f6 e5f6 g7f6 h2h8 g8f7 h1h7
dqbRJ|1937|plan|8/pp5p/3k1pp1/3P1p2/1P6/P1p1PP1P/4K1P1/8 w - -|e3e4 f5e4 f3e4 f6f5 e4f5 g6f5
09IzA|1938|mates|r1r5/3Q1Rp1/1p3bkp/p7/PnP1P3/6P1/5PP1/6K1 b - -|c8d8 f7g7 f6g7 d7f5
fV8dQ|1938|reveal|4rbk1/5p1p/1n4p1/8/p1PNq3/3N3P/1P1Q1PPB/R5K1 w - -|a1e1 e4d3 d2d3 e8e1 d3f1 e1f1
kBvyy|1939|plan|2b5/8/1P3K2/4p3/N2k4/8/8/8 w - -|f6e7 e5e4 e7d6 e4e3 d6c7 c8a6
nK0OO|1940|free|r4rk1/pbpq1p1p/1p1b2p1/3p1n2/1P1P4/P3PNPB/2Q2P1P/R1B2RK1 b - -|f5e3 h3d7 e3c2 a1a2 c2b4 a3b4
1DxVb|1941|mates|3q1r2/1p3pk1/p3b1p1/4Q2N/2r1P2P/6P1/PPP5/1K4R1 b - -|g7h6 e5g7 h6h5 g3g4 e6g4 g7h7
37X1l|1941|reveal|3r2k1/1b6/4q1pp/p1RpPp2/P2Q1P1P/1P2P1P1/8/6K1 b - -|e6b6 c5c8 d8c8 d4b6
ZyA0e|1942|plan|8/R3rk2/8/2ppn2Q/8/1P2q2P/6PK/8 b - -|f7f6 h5h4 e3g5 h4g5 f6g5 a7e7
uoIGa|1942|skewer|r2r2k1/2p1pp1p/p1p3p1/5b2/1P6/P1b1BN1P/2P2PP1/3R1RK1 b - -|f5c2 d1c1 c2d3 c1c3 d3f1 g1f1
wp8R4|1942|mates|7k/2p1P1p1/3p1r1p/p2P4/Pp5n/3B1r1K/1P1RR2P/8 w - -|h3h4 f6f4 h4h5 f3h3 h5g6 f4f6
eTgvu|1943|queen|8/8/K5p1/P4p2/8/5k2/8/8 b - -|g6g5 a6b5 g5g4 a5a6 g4g3 a6a7 f3f2 a7a8q
MBD4n|1944|mate|r4b1r/1pq1kppp/p3p3/2PQ1b2/B7/4B3/PPP2PPP/R3R1K1 b - -|e6d5 e3g5
nn3VT|1944|fork|2kr2r1/ppp4Q/3N4/3n4/3P4/P7/1P1q2PP/R4R1K b - -|c7d6 h7f5 c8b8 f5d5
AtyHa|1947|plan|3r1r1k/p5qp/1p1NRp2/7p/2PQ4/1P6/P4PPP/6K1 b - -|f6f5 d6f7 h8g8 d4g7 g8g7 f7d8
GoEI9|1947|queen|8/6p1/6k1/1R4P1/pK1p3r/P7/8/8 w - -|b4a4 d4d3 a4b3 h4d4 b3c3 d3d2 c3d4 d2d1q
Hp7dv|1947|mates|4rRk1/3q3p/4p1pP/3pQ3/3P4/pP6/1r4P1/5R1K b - -|e8f8 e5h8 g8h8 f1f8
YCwhJ|1947|pin|r4r1k/pp1b2pp/1q2p2n/3pPp2/n2N1P2/2PP2PP/P2NQ1B1/R4RK1 w - -|f1c1 a4c3 e2e3 b6d4 e3d4 c3e2 g1f2 e2d4
df061|1948|plan|8/8/8/p3kp1P/1p6/4K3/P1P5/8 b - -|e5f6 e3f4 f6e6 f4g5
zZKYi|1948|plan|r1b1r1k1/ppp2ppp/3p4/3P2q1/2B1n3/2PN4/PB3PPP/R2Q1RK1 w - -|d1f3 e4d2 f3f4 g5f4 d3f4 d2c4
QCr3Z|1949|pin|r4rk1/1R3pp1/p2bpn2/2q5/8/5Q1P/5P2/6RK b - -|f8b8 f3f6 c5d5 f2f3 d5f3 f6f3
hJYV4|1949|pin|r4rk1/pp1n1p2/2pq4/5bQ1/2B5/2N5/PPP2PPP/R5K1 b - -|f5g6 c3e4 d6e5 g5g6
RlCGm|1950|plan|2k5/ppp2p2/5B1r/2b2R1p/4P1pP/2Pr4/PP4P1/RN5K w - -|f6g5 d3d1 h1h2 c5g1 h2g3 d1d3 f5f3 g4f3
dYbCE|1952|fork|2k1rr2/pp1n2p1/2p3b1/3n2Np/1P5q/P2P1P1B/1BP3Q1/R4RK1 w - -|b2c1 h4d4 g1h1 d4a1
oTUqP|1952|reveal|8/6r1/3p3p/3Pk1pP/6R1/5PK1/5P2/8 w - -|f3f4 g5f4 g3h4 g7g4 h4g4 e5e4
1Kekq|1953|pin|r2r2k1/4bp1p/2q1p1p1/p3P2P/npPpNP2/3Q2P1/PPR2BK1/5R2 w - -|h5g6 a4c5 d3f3 c6e4
tW5yf|1953|trade|r2rb1k1/1p4p1/1q2p2B/4Pp1Q/p3N2P/2P4R/1b3PP1/1R2K3 w - f6|e4f6 g7f6 h3g3 g8h7
MScMQ|1954|lure|4rrk1/pp3nb1/2p5/2P2bN1/2Bp2p1/P2Q4/1P3P2/2K1R2R b - -|f5d3 c4f7 f8f7 e1e8
WbfSW|1954|plan|4kr2/p6R/1p4p1/2pq1pp1/8/1PQ3P1/P4P1K/8 b - -|e8d8 c3g7 f8f7 g7f7 d5f7 h7f7
iQfwD|1954|fork|4rr2/ppq2p1k/7p/2p5/3p1bQ1/2PP4/PP1N1PP1/R4R1K w - -|d2e4 f7f5 g4f3 f5e4
pwTHD|1954|lure|1k6/2p2Q2/1p2P3/2p4p/4n2q/7N/P6K/3R4 w - -|e6e7 h4g3 h2h1 g3h3 h1g1 h3g4
8zRSt|1955|mate|8/5p1k/2P3pp/1Q3q2/3b4/6PP/7K/1R6 w - -|h2h1 f5h3
UKQik|1955|queen|3r3k/N6p/4Qp2/2p1b3/2P1PP2/1Pp5/7P/6K1 w - -|a7c6 c3c2 c6d8 c2c1q g1g2 c1d2
1jJvZ|1956|mates|2r3k1/pb3p1p/1p2rBp1/3qP3/7Q/6R1/P1P3PP/R5K1 b - -|c8c2 h4h7 g8h7 g3h3 h7g8 h3h8
Oy0HU|1956|trade|6k1/1q4p1/p2Rn3/1p6/1Pr2Pb1/4B1PP/P2QpK2/7R w - -|d6d8 e6d8 d2d8 g8f7 h3g4 b7h1
xvKiC|1956|free|5rk1/1p2Q1p1/pp4r1/8/PP2P2p/R5Bq/2P2P2/5RK1 w - -|a3f3 f8f3 e7e8 g8h7 e8g6 h7g6
Y4bUI|1958|trade|8/8/1p4p1/p4pP1/PkB1bP2/1P2P2r/1KR5/8 w - -|c4f1 e4c2 f1h3 c2b3 h3g2 b3a4 g2d5 a4e8
64jHM|1959|plan|1r2r1k1/bbp2ppp/p2p2q1/P2PP3/1p6/5N1P/1P3PP1/R1BQR1K1 w - -|f3h4 g6g3 c1e3 a7e3 e1e3 g3h4
h9LoW|1959|lure|3r2k1/pp1q1p2/2p2Qb1/6Np/2P4P/8/5PP1/5RK1 b - -|d7d6 g5e6 d6e6 f6d8
kKsGe|1959|plan|8/p3k3/8/P3P1R1/5Pp1/6Pp/r7/5K2 w - -|g5g4 a2a1 f1f2 h3h2
0wBcg|1960|lure|1r1r2k1/1B3ppp/4p3/p7/P7/1R3QP1/2q4P/1R5K w - -|b7e4 b8b3 f3b3 c2e4
NvmUg|1961|trade|5rk1/pp4p1/7p/3n4/4R3/P3P2P/1q1NQnP1/3R2K1 w - -|e4d4 f2d1 e2d1 d5e3 d1b3 b2b3
N0dkz|1962|mates|2r1k3/1p3ppp/p7/3Rp3/2P1P3/5PKP/1r4P1/3R4 b - -|c8c4 d5e5 e8f8 d1d8
IMXfm|1963|reveal|r1bqnrk1/p3npp1/1b5p/3NP3/7B/5N2/PP3PPP/R2QR1K1 b - -|b6c5 d5e7 c5e7 d1d8 e7d8 h4d8
T2KZF|1963|reveal|3r4/1p4pk/1b4qp/2p1rN2/3pP3/Pp1P1R1Q/1P4PP/4R1K1 b - -|d8d7 f5h6 g6h6 h3d7
mMsKM|1963|reveal|7r/1pp2pp1/1p2k2p/8/4n3/3NP2P/PP4P1/3R2K1 b - -|h8d8 d3c5 e4c5 d1d8
77wM3|1964|mates|1q2kr2/4r3/pp2N2p/4n1p1/2PN2Pn/1P5P/P4P2/RQ3RK1 w - -|e6f8 e5f3 d4f3 h4f3 g1g2 b8h2 g2f3 h2h3
9oz8K|1965|mates|2kr1br1/ppp2p1p/2np1q1p/3Np2Q/P3P3/1B1P1b2/1PP2PPP/R4RK1 w - -|d5f6 g8g2 g1h1 g2g4
6OMuh|1969|lure|8/b6p/6p1/1B1kpp2/2Np4/3K1P1P/6P1/8 w - -|b5e8 e5e4 d3d2 d5c4 e8f7 c4c5 f3e4 f5e4
QHOah|1969|plan|8/p7/3k4/1P4p1/3K2Pp/7P/8/8 b - -|d6e6 d4e4 e6d6 e4f5 d6c5 f5g5
l9srG|1969|lure|4k2r/pb1q1pp1/1p1Pp1p1/6N1/P2Q2P1/2r4P/2P2P2/R3R1K1 b k -|d7c6 d6d7 c6d7 d4c3
tSD6n|1970|fork|rnbq3r/pp2bkpp/3p4/7Q/3NnB2/8/PPP3PP/RN3RK1 b - -|f7g8 h5d5 g8f8 d5e4
eH3sV|1973|fork|2r3k1/p4p1n/1p6/2p4Q/8/4PP2/Pq3P1P/3R3K b - -|b2f6 h5g4 h7g5 g4c8
tNvgL|1974|pin|4k2r/2qnn1pp/4bp2/BB2p2P/Q2pP3/8/PP3PP1/5RK1 b k -|c7b8 f1c1 e8f7 b5d7 e6d7 a4d7
K87Bs|1975|fork|2r5/BR2nk2/3p4/3Pppb1/1p2n1p1/8/PP2NPP1/1K2R3 w - -|b7b4 g5d2 b4e4 d2e1
DMh5i|1976|mates|4rk1Q/p7/3p2P1/2pb1P2/1Rp1p1P1/2P1P3/q2r4/2K5 b - -|f8e7 h8g7 d5f7 g7f7 e7d8 b4b8
H14CC|1976|mates|r3r1k1/3Q1R1p/n2p2p1/P1pPb1N1/1nPq3P/1R4P1/6BK/8 b - -|a8d8 f7f8 e8f8 d7h7
lVpaL|1976|pin|r1b2rk1/2q2ppp/p1pbp3/8/3N4/2P3B1/PP3PPP/R2QK2R w KQ -|d4e6 f8e8 e1g1 e8e6
9gjX3|1977|pin|r3r1k1/5pp1/ppR2qbp/8/P1QNP3/5P2/6PP/5RK1 b - -|f6d8 c6g6 a8c8 g6c6 d8d4 c4d4
rBWYm|1977|fork|r2q1rk1/ppp2pp1/2P4p/8/1bB5/2N2p2/PP4PP/R2QK2R w KQ -|d1f3 d8h4 g2g3 h4c4
k91Oe|1978|reveal|3r1rk1/p5pp/b3pq2/2pp4/1nP1p3/1P2P1P1/P2NQPBP/2R2RK1 b - -|b4a2 d2e4 d5e4 e2a2
0jMUi|1980|free|rnb2rk1/1p3ppp/p2b4/3qP3/5B2/2P3P1/PP2Q2P/R3KBNR w KQ -|a1d1 d5h1 e5d6 h1g1 f4e3 g1h1 e2g2 h1g2
EKypx|1980|mates|rn3r1k/p4Bpp/1p6/q2pN2Q/2pP4/2P4R/P4PPP/1b4K1 b - -|a5a3 h5h7 b1h7 e5g6
LxfJu|1980|mates|Q1kr4/p1p2ppp/3Rp3/8/1q6/2R3P1/P1PK1P1P/1r6 b - -|b4b8 c3c7 c8c7 a8c6
iPpBR|1980|fork|1k6/3Q4/7p/pP1p2nP/P2P4/5q2/2R3K1/8 w - -|g2g1 f3d1 g1h2 d1c2
P1qVe|1981|mate|2k2n2/8/1pNPb3/pB2K3/P7/8/8/8 b - -|e6d7 b5a6
jM73B|1981|mates|r1bqr1k1/1pp2ppp/pb6/3p4/3nnP1B/P1N2N1P/1PP1B1P1/R2Q1RK1 w - -|h4d8 d4f3 g1h1 e4g3
ULWcn|1982|mates|r5k1/pp2pp1p/1q1p2pQ/7P/4n3/2P5/b1PR1PP1/3K1B1R w - -|h5g6 e4c3 d1e1 b6b1 d2d1 b1d1
Ug48q|1982|plan|6R1/4Np1p/5p1k/p3p3/1p1q4/5KP1/PP3P1P/2r5 b - -|c1f1 e7f5 h6h5 g3g4 d4g4 g8g4 f1f2 f3f2
ssxP3|1982|reveal|2rr3k/1p3p1p/p2b1p2/4qP2/8/1B4RP/P4PP1/1R1Q2K1 w - -|d1h5 e5e4 b1f1 d6g3
RZc2h|1986|lure|3r1rk1/1bR3np/p1qP1pp1/2p5/3p4/5PB1/PP1Q2PP/2R3K1 b - -|c6d5 c1c5 d5a2 c7b7
E1zzs|1987|skewer|rnb2r1k/3p2pp/p1p5/4N3/Np2n2q/1B5P/PPP3P1/R1BQ2KR w - -|d1g4 f8f1 g1h2 f1h1 h2h1 e4f2 h1g1 f2g4
X2orf|1987|fork|r7/P3k1p1/1B2p1p1/1P2b1Pp/5q1P/8/4QP2/3R2K1 w - -|e2e3 f4g4 g1f1 g4d1
tm8YM|1988|plan|8/8/6p1/7k/7p/6PP/7K/8 w - -|g3g4 h5g5 h2h1 g5f4 h1g2 f4e3
4Sqfo|1989|mates|k4b1r/ppB1pppp/8/1B3n2/3r1K2/8/PP3P1P/2R4R w - -|f4f5 g7g6 f5g5 f7f6
jxcoq|1989|mates|5k2/R7/8/p3r1n1/6R1/1P5P/P2r2P1/6K1 w - -|g4c4 g5f3 g2f3 e5e1
DEPXJ|1991|reveal|r1bqkb1r/pp2n1p1/2p4p/3np1N1/2B2p2/2NP3Q/PPP2PPP/R1B2RK1 w kq -|h3h4 e7g6 h4h5 d8g5 h5g5 h6g5
kwkg9|1991|reveal|5rk1/1p2q1b1/p2p4/3Pn2p/P1P3p1/4B1R1/1P1NB1Q1/6K1 w - -|d2f3 e5f3 e2f3 e7e3
qKgNh|1991|queen|8/8/PRp1rBkp/4P3/2b5/3pK3/8/8 b - -|c6c5 a6a7 e6b6 a7a8q
Ezvu7|1992|mates|5rk1/2p3pp/2Qn4/p7/P5P1/B1PqPr1P/5P1R/R3K3 w Q -|a1d1 f3e3 f2e3 f8f1
PN7Lp|1992|skewer|8/3K4/8/8/5p2/8/2Q2k2/7q b - -|f2f3 c2c6 f3e2 c6h1 f4f3 h1h5
RpDCV|1992|fork|r3k2r/ppp2pp1/5n1p/2bPN3/2P1n3/1P6/P2P1PPP/RNB1K2R w KQkq -|e1g1 c5d4 b1c3 d4e5
t3Pvb|1992|queen|2k5/pR3K2/3rP3/8/8/2p5/P7/8 w - -|b7a7 d6e6 f7e6 c3c2 a7a4 c2c1q
DCC8C|1993|fork|5k2/R7/2N4p/8/2p5/b2r4/6PP/6K1 w - -|c6e5 a3c5 g1f1 c5a7
TFzSd|1993|reveal|6rk/1p4q1/p4n2/P1pP3p/1r3P2/2Q1P2P/R5BK/2R5 w - -|c1e1 f6g4 h3g4 g7c3
GAdGl|1995|trade|rn2k1nr/ppp3pp/2q5/8/4pBb1/2P2N2/P1P1QPPP/3RKB1R w Kkq -|f3e5 g4e2 e5c6 e2d1
rANQE|1996|pin|3r2k1/pp3pbp/qn4p1/8/4BB2/PQ2P1P1/1PRr1P1P/5RK1 w - -|f4c7 d2d1 e4g2 d1f1 g2f1 d8d1
qmcTl|1997|lure|7r/pppk1pp1/8/3PrRp1/6Q1/2P1P3/PP1N2Pq/R5K1 w - -|g1f2 h2h4 g4h4 e5f5 h4f4 g5f4
0nuMM|1999|mates|6k1/1b3qpp/3N4/2p5/Pn1p4/1P3PPn/6KP/R1BQr3 w - -|d1e1 f7f3 g2h3 f3h5
WWX1p|2000|pin|4r2k/8/p1p3P1/7p/P1P1p3/4B2Q/B3q1KP/8 w - -|e3f2 e4e3 h3f5 e2f2 f5f2 e3f2
dOMYv|2000|mate|r7/4Q3/p5pp/3q4/4krPP/1P6/P1P2P2/5K1R b - -|e4f3 e7e2
nV2JM|2000|fork|5r1k/p3r1p1/1p2n2p/2p1Rp1Q/q4P2/P2B3P/6P1/1RB3K1 w - -|e5f5 a4d4 g1h2 d4d3 f5f8 e6f8
VtIzp|2001|pin|8/5pk1/6p1/5r1p/5R1P/4K1P1/5P2/8 b - -|g7f6 e3e4 f6e6 f4f5
FIHxp|2002|skewer|2rq1rk1/p3bpp1/1p2pn1p/3bB3/8/3QPN2/PP3PPP/1BR2RK1 b - -|d5f3 c1c8 d8d3 c8f8 g8f8 b1d3
WBe5J|2002|trade|1k1r3r/pppq1p1p/2b2p2/2b2n2/2P2B1N/3p2PB/P4P1P/1R1Q1RK1 b - -|f5g3 h3d7 g3e2 d1e2 d3e2 d7c6
UXE5F|2003|mates|1r6/p2R1pp1/1bp4p/4P3/Q1k3P1/5b1P/PP3q2/1K6 b - -|c4c5 b2b4 c5c4 a4b3 c4b5 a2a4 b5a6 b3c4
jliDn|2003|queen|8/8/2k5/2P5/pK3p1P/P7/8/8 w - -|h4h5 f4f3 h5h6 f3f2 h6h7 f2f1q h7h8q f1b1
QR5gn|2004|lure|6k1/6p1/2p2r1p/p1pn3q/Pp2R3/1P1P3P/2PQ1PK1/7R w - -|d2e2 d5f4 e4f4 h5e2
2ARvD|2005|plan|r4rk1/pp1q1ppp/3b1n2/3p1N2/4N3/8/PP2QPPP/2RR2K1 b - -|f6e4 e2g4 d7f5 g4f5
JGsCL|2005|reveal|5n2/3r3k/3P2pp/pPq2p2/P7/2r2B1P/4R3/3QR2K b - -|c3f3 e2e7 h7h8 d1f3
k28bv|2005|plan|8/6pp/4k3/KP6/8/P7/6nP/8 b - -|e6d7 a5a6 g2f4 b5b6 f4d5 b6b7 d7c7 a6a7
PeVDt|2006|lure|5k2/1b1n1pp1/p3p2p/1pq5/4NQ2/P2B4/1PP2PPP/6K1 b - -|c5d4 f4c7 d4b6 c7d7
0xPD1|2008|reveal|5r1k/ppb4p/8/2pp2pq/8/1PPP2PP/P1QB1nBK/R7 b - -|h5h4 d2f4 c7f4 c2f2
07SAP|2011|pin|8/p3R1pk/1p3n1p/7P/1BPr1pP1/P7/5P2/2K5 w - -|b4c3 d4c4 c1b2 c4c3 b2c3 f6d5 c3c4 d5e7
9SjZE|2011|plan|k2r4/nppqrp1p/p2p1bpP/3P4/P1Q2P2/1R2B3/1PP1B1P1/2K4R b - -|d8e8 b3b7 e7e3 c4a6
enmhw|2011|plan|2r4k/6rp/p7/2K1QN2/4P3/n2P3P/8/8 w - -|c5d4 a3c2 d4d5 c2b4 d5e6 c8e8
rGpN4|2011|mates|4R3/pp4k1/3p2p1/PPpN1p2/2Pn1P2/3P3b/3Q2pP/7K w - -|h1g1 d4f3 g1f2 g2g1q f2f3 h3g4
NvcLJ|2013|skewer|r7/8/7k/p7/1p3P1p/1P3K2/P5R1/8 w - -|f3g4 a8g8 g4f3 g8g2 f3g2 h6g6
Ebpgo|2014|lure|4r2k/q5pp/1R6/pP1P4/4pP2/P2nQ3/B1r3PP/3R2K1 w - -|d1d3 a7b6 e3b6 e4d3
LUnKE|2015|pin|8/1R5p/P2k1p2/8/8/6P1/1P1p2PP/2rR2K1 w - -|b7b6 d6c5 g1f2 c1d1
tnQnt|2016|lure|r7/6k1/p3p1p1/3bPp2/3P4/R1p5/R4PP1/6K1 w - -|a3a6 c3c2 a2c2 a8a6
9aD10|2017|queen|8/5B2/7K/k1n3p1/8/1p2P1P1/7P/8 w - -|h6g5 c5e4 g5f4 b3b2 f7g6 b2b1q
b8Gfr|2017|mates|3r3r/p4ppp/bpN1k3/2n5/5B2/2N5/P1P3PP/4R1K1 b - -|e6d7 e1e7 d7c6 e7c7
n6sCs|2017|fork|5r2/3R1Pk1/3p1n1p/3Pp3/4P3/8/5RPK/8 w - -|d7d6 f6e4 f2e2 e4d6
04jz1|2019|fork|5rk1/pb2Rppp/1p4q1/2n5/2BNnB2/2P5/PP1Q2PP/6K1 w - -|d2c2 g6f6 e7b7 f6f4 b7f7 f8f7
Axbq1|2019|pin|r4rk1/pp1nqppp/2p1b3/3n4/3P4/2NB1N1P/PPP2PP1/R2QK2R w KQ -|c3e4 e6f5 e1g1 f5e4 d3e4 e7e4
pG3ZA|2019|pin|r4rk1/ppq3p1/3pQ2p/5n2/2B5/5N2/PP3PPP/5RK1 b - -|c7f7 e6e4 g8h8 c4f7
vCdpZ|2019|mates|5bnr/pp1k1ppp/3Bp3/5b2/2RK4/2NB4/1q3PPP/3Q2NR w - -|d6f8 b2f2 d4e5 f7f6
vIrqe|2019|trade|8/6k1/4P2p/4K3/5P2/8/6r1/8 b - -|g2g5 f4g5 h6g5 e5d6 g5g4 e6e7 g7f7 d6d7
HVPi0|2020|trade|1k5r/pp6/2p4q/P2P4/2P1B3/4R1P1/5PQr/5RK1 w - -|d5c6 h2g2 g1g2 h6h3 g2f3 h3f1
Sg75W|2020|mates|1r4k1/p2R1ppp/1p6/6q1/2Q5/P4P2/1P2rP1P/2R4K b - -|e2f2 c4c8 b8c8 c1c8 g5d8 d7d8
tq8fT|2020|mates|1k4r1/p1p1q3/1p4r1/3Q1p1p/3Pn3/1P1BP1b1/PB3P1P/2R2RK1 w - -|f2g3 g6g3 g1h1 g3g1 f1g1 e4f2
2QNPR|2022|plan|r1br2k1/4qpb1/p1pp1npp/6Q1/3BP3/2N4P/PPP1B1P1/3R1RK1 w - -|d4f6 e7a7 f1f2 h6g5
dVMnH|2022|lure|1r3r2/3b1p1k/6pb/1p1B3p/4P3/P1qp1NQ1/5PPP/R2R2K1 w - -|f3e5 h5h4 g3h4 c3e5
JCALG|2023|lure|4r1r1/p2k2p1/1ppbn3/3pq2P/6P1/1NPQ1P2/PP2N1K1/5R1R w - -|b3d4 e6d4 d3d4 e5e2
tHyGM|2023|mates|Q3b1rk/6rp/1Qp3q1/4Pn2/8/4pB1R/R2p2PP/4B1K1 w - -|e1d2 g6g2 f3g2 g7g2 g1f1 g2f2 f1e1 g8g1
tBHLW|2024|reveal|r1b2r2/1p2bpkp/p3p3/1B6/P7/2Q1Bq1P/1PP2P2/2K4R b - -|e7f6 e3h6 g7h6 c3f3
B6rwB|2025|mates|8/7R/6p1/1p2rpk1/8/1B4KP/P1Pr1P2/8 b - -|e5e2 f2f4 g5f6 h7f7
bB5Cy|2025|pin|6r1/1ppk4/5R2/1P3p2/4r1p1/2B2nKp/1P3P1P/5R2 b - -|f3d4 f1d1 d7e7 d1d4 e7f6 d4e4
cr8IS|2026|mates|8/3r2kp/6p1/2bP2K1/2N3P1/7P/8/3R4 w - -|h3h4 d7f7 h4h5 c5e7
BvanR|2027|mates|2r1r3/1bq2pkQ/p7/8/1p1pPN2/1P6/1PP4R/2K5 b - -|g7f8 f4g6 f7g6 h2f2 c7f7 f2f7
7s1Iy|2032|fork|4rr1k/p5p1/1pn3qp/5p2/8/P4NPQ/1B3P1P/2R3K1 b - -|g6g4 h3h6 h8g8 h6c6
qFVca|2032|reveal|r2q1rk1/ppp1bppp/2n5/3pP3/3Pn1b1/2NB1N2/PP3PPP/R1BQR1K1 b - -|c6d4 d3e4 d5e4 d1d4
fg5qT|2033|plan|r1bqk2r/p3ppbp/5np1/8/3p4/2NBB3/PPP2PPP/R2Q1RK1 w kq -|e3d4 d8d4 d3b5 f6d7 d1f3 a8b8
sy3z4|2033|reveal|r1b2rk1/ppq2ppp/2nbpn2/3pN3/3P1B2/2PB2Q1/PP1N1PPP/R3K2R b KQ -|g7g6 e5g6 h7g6 f4d6
z9gvE|2033|plan|6k1/4bp1p/2p1n1p1/qp2p3/Pp2P3/1PrRPK1P/3QB1P1/R7 w - -|d3c3 e6g5 f3g3 g5e4 g3h2 e4d2
4UhTN|2034|mate|r3k1r1/5p1p/p1p2p2/2Np4/1q1N2b1/4PK2/PP3PPP/2RQ3R w q -|f3f4 b4b8
eQ6gh|2034|mates|r1b1kbnr/3p1ppp/p1n1p3/2q3NQ/8/6P1/P1PBPP1P/3RKB1R b Kkq -|g8f6 h5f7 e8d8 g5e6 d7e6 d2a5
MLTnB|2035|skewer|7r/1b1r1pk1/p7/6p1/P1PB2pq/1P6/5RP1/3Q1RK1 b - -|f7f6 d4f6 g7g8 f6h8 d7d1 f2f8 g8h7 f1d1
kVow2|2035|pin|8/1R6/6p1/r5k1/2BKP1P1/p6P/1p6/8 w - -|e4e5 a5a4 d4d3 a4c4 d3c4 a3a2 b7b2 a2a1q
USzyP|2037|plan|r3qrk1/p5b1/1p1p1n2/2pPpb2/2P3p1/2N2PB1/PP2B1P1/R2Q1RK1 b - -|e8h5 f3g4 f5g4 f1f6 f8f6 e2g4
WffpF|2037|fork|r3r1k1/p4ppp/1pnq4/4P1B1/3pn3/P6P/BPPQ2P1/R4RK1 b - -|d6e5 a2f7 g8h8 f7e8 a8e8 d2f4
nqxll|2037|fork|r1b2k2/pp4bp/6p1/2qn1B2/2pN4/P7/1P1Q2PP/5R1K b - -|c8f5 d4e6 f8g8 e6c5
c6IhE|2038|plan|r4rk1/pb3p2/1p2p3/2b4q/4R3/2Q5/PPP1BPPP/R5K1 b - -|h5h6 c3g3 h6g6 e4g4
sNEmj|2038|fork|rn1qk2r/1b3pp1/p3p2p/1p1nP3/3NB3/P1N5/1PP3PP/R2QK2R w KQkq -|c3d5 d8h4 e1f1 h4e4
POEIr|2039|mates|r4rk1/pp2pp1p/6p1/2pPbb2/2P5/q7/P2B2PP/1R1QKBNR w K -|b1b7 e5g3 h2g3 a3g3 e1e2 f5d3
w3M15|2039|mates|2r3k1/4bpp1/4p2p/2npP2P/1p1N1PP1/pPq1PN2/P3Q3/1K5R w - -|h1c1 c3c1 b1c1 c5b3 c1b1 c8c1
aDFIi|2040|plan|8/p7/1p4kp/2pR1p2/2P2pbP/PP1K4/8/8 w - -|d5d6 g6h5 d3d2 h5h4 d6h6 h4g3
1vwOL|2041|reveal|3rrk2/p3b3/2p3p1/5p2/2B1N1K1/4P3/PP1B4/5R2 w - -|g4g3 e7h4 g3f3 e8e4
DuDYQ|2041|fork|b4k2/P4p2/6p1/6Pp/2PR4/8/1KP5/6r1 b - -|g1g5 d4d8 f8e7 d8a8 g5a5 c4c5
bFgUM|2041|plan|r3r1k1/5pp1/pq1p3p/1p1b4/1PpbP3/P7/BBQPRPPP/4R1K1 b - -|d5e4 b2d4 b6d4 e2e4
TnaPF|2042|mate|2b3k1/8/3P2p1/1Q2b3/4N3/2P1qr1P/1P4P1/R4K2 w - -|g2f3 c8h3
YwAk9|2042|skewer|6rk/p3q2p/1p1n4/2p2P2/P2p1pQb/N2P4/1P5P/2R2R1K w - -|g4f4 h4g5 f4f3 g5c1
joL82|2042|reveal|r5r1/3qkpQp/pp1b4/3R4/8/4P3/PP3PPP/R1B3K1 w - -|g7h7 d6h2 h7h2 d7d5 c1d2 d5d2
ilfGW|2043|queen|8/p7/1p6/2r2kP1/3p1P1P/P2R2K1/8/8 w - -|h4h5 c5c3 d3f3 d4d3 g3f2 d3d2 f3c3 d2d1q
nSRQw|2043|skewer|r2qr1k1/p4p1p/2p1nbp1/1p1p4/3P2b1/2PQ1N2/PPBN1PPP/R3R1K1 w - -|h2h3 g4f5 d3f1 f5c2
rWtg3|2043|fork|r1b1rbk1/p1qn1pp1/4p2p/2p1P2N/3p2Q1/1P3N1P/PBP2PP1/R4RK1 b - -|d7e5 h5f6 g8h8 f6e8
lkRJd|2044|reveal|r1b2rk1/pp1nppbp/3p1np1/q1p5/2PP4/1PN1PN2/PB2BPPP/R2QK2R w KQ -|f3g5 c5d4 e3d4 a5g5
ALt2j|2045|reveal|r1b2rk1/3p2bp/2p3p1/pq2P3/4QP2/1Pp1B1PB/P1P4P/2KR3R w - -|c1b1 d7d5 e5d6 c8h3
OcWge|2045|reveal|2r2k2/1p6/p1p1b3/3pQpP1/1P1P4/P3KNPq/4P3/2R5 w - -|e5e6 f5f4 g3f4 h3e6
QOUse|2045|fork|1r4k1/2pb2p1/B1n2pP1/3p3p/5q1P/2Q5/PP6/1K1R3R w - -|d1d5 f4e4 b1c1 e4h1 d5d1 h1h3 c3h3 d7h3
lytrL|2045|trade|r2Brk2/ppP1Nppp/3pb3/8/8/8/PP1KNPPP/R7 w - -|c7c8q e6c8 e7c8 e8d8 c8a7 a8a7
SNQ4Q|2046|mates|2Q5/1p6/4p1kp/p3Ppp1/3Pp3/Pq2B1PP/1P4K1/8 b - -|b3e3 c8g8 g6h5 g8e8
W7l14|2046|lure|8/5b2/5P1p/1p1p4/p1k2P1p/P1P2B1K/1P1R4/5r2 w - -|h3g4 h6h5 g4h4 f1f3
xA8bt|2046|free|1k3r1r/pp2b3/2p5/3Pq3/5p2/P1P3p1/1PQN1PP1/3KR1R1 b - -|e5d5 e1e7 f4f3 g2f3 g3f2 g1f1
hTROZ|2047|plan|6k1/R6p/p2K2p1/1r6/8/1bB5/8/8 b - -|b5d5 d6e7 d5d8 e7d8
H1dBp|2048|mates|6k1/1pp3pp/p2p1r2/3Pn3/P4p2/2N2nK1/BP3P1P/R4R2 w - -|g3g2 f6g6 g2h1 g6h6 h2h3 h6h3 h1g2 h3h2
4tooS|2049|plan|4Rbk1/p1B2p2/2p4p/3p2p1/3P4/1rP3P1/1P2RP1P/1q3BK1 b - -|b3b2 e2b2 b1b2 c7d6
dLuk9|2050|mate|8/p7/1r5P/k1QN1K2/3P1p2/5r2/P7/6q1 b - -|b6b5 c5a7
JIkup|2051|fork|5r1k/p7/1p2R2p/2b1N1p1/2P1Q2K/1P4P1/P6P/5q2 w - -|h4h5 f1h3 e4h4 h3e6
HgAhA|2052|mates|4r1k1/6n1/p6R/4n1rp/2P3p1/1P6/PQ3PPP/5RK1 w - -|f1e1 e5f3 g2f3 g4f3 g1f1 g5g1 f1g1 e8e1
nhn9r|2053|plan|2r1brk1/p4p2/2p1p1p1/2Q1P2n/3R2B1/P6q/1P3P2/4N1K1 b - -|h3h4 e1f3 h4g4 d4g4
DBxb9|2054|reveal|4rrk1/pp4p1/2pq1bQ1/4N3/3Pp3/1PP3P1/P5P1/4RRK1 w - -|e1e4 f6e5 g6h5 f8f1 g1f1 e8f8
E2K3L|2054|queen|8/8/5Q2/P7/5kp1/K7/8/1q6 b - -|f4e3 f6b6 b1b6 a5b6 g4g3 b6b7 g3g2 b7b8q
X9a0c|2054|fork|r3k2r/pp2n3/3p4/2p2q1p/2P2Bn1/1PNP2P1/P5KP/R2Q1R2 w kq -|f4d6 g4e3 g2g1 e3d1 f1f5 e7f5
Q8h9o|2056|mates|8/5pk1/2P1p1p1/1q6/3K1P2/3PP2p/8/7Q w - -|h1h3 b5b4 d4e5 b4c5 e5e4 c5d5
SnqQz|2056|mates|2r3r1/qpNkn2p/3p1Qp1/8/P3P3/5P2/6PP/2R4K b - -|a7e3 f6e6 d7d8 e6d6
V6txY|2056|mates|r3r3/4b1p1/p4k1p/1p2np2/5P2/1B6/PPP3PP/3RR1K1 b - -|e5g4 e1e6 f6f7 e6h6 f7f8 h6h8
tLhNc|2057|mates|r2q1k1r/p1Nbpp1p/2Q2np1/4N3/2B1PB2/8/Pb3PPP/5RK1 b - -|d7c6 f4h6 f8g8 c4f7
QQU59|2058|lure|3r2k1/p4p2/6pB/8/3b1Q2/1Pr4P/q4PP1/4RRK1 b - -|a2b3 e1e8 d8e8 f4d4 f7f6 d4f6 b3f7 f6c3
bnyTT|2058|mates|1r3rk1/3npp1R/p1p5/6N1/3P4/qP6/P1B5/1K4R1 b - -|f7f5 g5f7 g8h7 c2f5
jlQZ4|2058|pin|1r2r1k1/1p3ppp/p3b3/4Q3/8/2P4P/qP1R1PP1/3R2K1 b - -|e6g4 e5b8 a2a4 b8e8
9zWEv|2059|pin|6k1/p7/3p2rp/P3b1N1/2p2p1Q/2Pq4/1P4PP/4R1K1 w - -|g5f3 d3f3 h4d8 g8h7 d8e7 e5g7
xJTkF|2059|skewer|2kr4/1pp3p1/6b1/QPqp1p2/P2N2P1/4PP2/6K1/3R4 b - -|f5g4 a5a8 c8d7 a8d8 d7d8 d4e6 d8c8 e6c5
kHjgy|2060|reveal|2kr1b1r/pp1b2pp/1qn5/1N2pp2/2B5/2B2P2/P5PP/1Q1RK2R b K -|a7a6 b5d6 c8c7 b1b6 c7b6 d6f7
aSH78|2061|trade|q4r1k/4bppp/5nb1/6P1/r1BBp3/4P2P/1Q3P2/2RR2K1 b - -|a8c8 g5f6 g7f6 d4f6 e7f6 b2f6
HaMqD|2062|mate|2k2r2/p1p5/Ppnbp1r1/3p3R/7N/1P1PP1nP/2P3B1/3QBqKR w - -|g2f1 g3e2
Lcxwu|2062|mates|1r6/5pk1/7p/p1pB2p1/5bKn/PP3P1P/3R1P2/4R3 w - -|d2e2 h6h5 g4h5 b8h8 h5g4 f7f5
bEu4A|2062|queen|1r6/1P6/7p/6p1/P3p1P1/1RKpk2P/8/8 w - -|a4a5 d3d2 b3b1 b8b7 b1b7 d2d1q
fxzpQ|2062|fork|6k1/p2r2np/1p1Pr1p1/1q2Rp2/2p4P/1B3PP1/PP2Q3/3R2K1 b - -|e6e5 b3c4 g8f8 c4b5 e5e2 b5d7
SxOGl|2063|pin|2r3rk/pp2R3/5Q2/3p3q/8/2P2P2/PP2K3/R5q1 b - -|g8g7 a1g1 h5h2 e2d3 h2g1 f6h6
XPxD9|2063|fork|rn1qr3/p1p2kpp/1p6/4Nb2/3P4/P1P1P3/5PPP/R2Q1RK1 b - -|f7g8 d1f3 b8d7 f3f5 d7e5 d4e5
hwQDE|2064|mates|3r1k2/R5Rp/2pp2p1/8/2pq1r2/8/1PP1Q1PP/7K b - -|d8e8 e2e8 f8e8 a7a8
ZogxQ|2066|pin|2k4r/pppr2pp/q1nP1p2/8/4P1Q1/1RB5/P4PPP/2R3K1 b - -|a6a2 b3b7 c8b7 g4d7
pejKe|2066|mates|2kr1b1r/Rp1n2pp/4p3/8/2NP4/2P2qB1/4Q2P/1R4K1 b - -|f3e2 a7a8 d7b8 c4b6
dn8p7|2067|fork|8/R3pk1p/2P3p1/p3p3/8/4nP2/r2r2PP/1R3BK1 b - -|e3g2 f1c4 f7f6 c4a2
oA1rb|2067|mate|1r6/1pN1R1p1/6r1/kp5p/1P5q/P3Q3/K7/8 b - -|a5a4 e3b3
bNIYc|2068|skewer|r2qk2r/2p2ppp/p1n5/1p2p3/3p2b1/1BPP1N2/PP3KPP/RNB1Q3 w kq -|f3e5 d8h4 f2f1 h4e1 f1e1 c6e5
0B7kA|2069|pin|8/pp4pp/2npqpk1/8/3Pr3/P2Q1N2/1P3PPP/3R2K1 b - -|d6d5 f3d2 f6f5 d2e4
eBqkJ|2069|mates|2q3k1/4prb1/p2p2Q1/3P4/p2B2P1/2P5/1r3PK1/7R b - -|c8e8 g6h7 g8f8 h7h8 g7h8 h1h8
kgtyp|2069|trade|r7/r3ppk1/6p1/qp1RPbNp/P2P1Pn1/1P5B/1Q6/K1R5 b - -|b5a4 d5a5 a4b3 b2b3 a7a5 a1b2
nUkM8|2070|mates|6k1/3R1pp1/1B5p/2P5/1P2P1Pb/r4K1P/8/8 w - -|f3f4 h4g3 f4f5 a3f3
MwcTJ|2071|free|rn2rbk1/pp1q1p2/2p2npB/8/3PP3/2N5/PPQ2P1P/RB2K1R1 w Q -|c2b3 f8h6 g1g6 h6g7
NDc8d|2071|mates|4Q1k1/1pp4r/3q2N1/6P1/1pnPP3/r3p2Q/2P5/2K5 b - -|g8g7 h3h7 g7h7 e8f7
o5Sf0|2071|reveal|2r5/1b2bp1k/p3p2p/1p1qPp2/8/P2B1NQP/1P3PP1/3R2K1 b - -|c8g8 d3f5 e6f5 d1d5 b7d5 g3f4
s9h3X|2071|fork|5q1k/r5rp/1Np1p2N/pnPpBp1b/3P3b/P2BPP2/5K2/R2Q2R1 w - -|f2e2 b5c3 e2d2 c3d1 g1g7 a7g7
tSoV1|2071|plan|r3k2r/ppp2ppp/2np1n2/8/2BPPBbq/2P1Q3/PP4PP/RN3K1R b kq -|f6h5 f4g5 h5g3 f1g1 g3e2 c4e2
wpy4o|2071|mates|2b3k1/2p2qpp/8/p1BPQ3/2P3r1/1P5r/P4PP1/3R1RK1 w - -|d1e1 g4g2 g1g2 f7f3 g2g1 h3h1
yMM91|2071|plan|2kr1b1r/1pp1ppp1/pn4p1/8/4p3/qBP1B2P/P1P1QPP1/1K1R3R b - -|b6a4 e2g4 e7e6 b3e6 d8d7 e6d7 c8b8 d7a4
ss0KV|2072|mates|r1b2nk1/pp2qrnp/2pp2B1/8/3P4/2P5/PP1N3Q/2K3RR b - -|f8g6 h2h7 g8f8 h7h8 g6h8 h1h8
2gait|2073|trade|2r1k2r/5ppp/p3p3/2qR4/5P2/1Q6/PP4PP/4R2K b k -|c5c1 e1c1 c8c1 d5d1
V0E6D|2073|fork|2kR3r/pp3Rpq/2p5/8/4pb2/8/PPP3QP/7K b - -|h8d8 g2g4 c8b8 g4f4 b8a8 f7f8 h7h4 f4h4
ZnUCe|2073|trade|1k6/1p4p1/3p4/Q3p2b/4Pr2/2P4P/PP1R1Pq1/4KR2 w - -|d2e2 h5e2 e1e2 f4e4 e2d2 g2f1
dktHD|2073|lure|4q1k1/pQr2pb1/2B1b1pp/1N6/8/3n4/PP4PP/R5K1 w - -|b7c7 e6d7 c7g3 d7c6 g3d3 c6b5
BOrHT|2074|queen|R7/1P6/8/K5r1/P7/6pk/8/8 w - -|a5b6 g3g2 a8h8 h3g4 b7b8q g2g1q
GB0lh|2074|mate|2q1br1k/6R1/4pBBN/3p4/2p2P2/2N1b3/6PP/5K2 b - -|e8g6 g7f7
HIlQI|2074|reveal|2b1k2r/3nqp2/r1pQ4/p3p3/PpB1Pp2/5P2/1PP4P/2KR2NR b k -|a6b6 d6c7 e7d8 d1d7 d8c7 d7c7
kFkny|2074|pin|4rrk1/p3b1q1/5n1p/1p6/5Q2/2B2R2/PP2R1PP/7K b - -|f8f7 f3g3 f6h5 g3g7 h5g7 f4c1
jMiGT|2075|plan|5rk1/5pp1/pp3n1p/3q4/3p2n1/PN1P2P1/1P2PP1P/2RQR1K1 w - -|b3d2 g4f2 g1f2 f6g4 f2g1 g4e3
kNahM|2075|skewer|5Q2/8/4pk2/5p2/2P2q2/7p/PP6/6K1 b - -|f6e5 f8b8 e5e4 b8f4 e4f4 c4c5
oEEgQ|2075|free|3r1rk1/1B3pbp/1q4p1/p3N3/R4B2/1N1b1QP1/2n2P1P/4R1K1 w - -|e5d3 b6b3 d3c5 b3f3 b7f3 c2e1
LUVXt|2079|mate|2B1r1k1/8/p6p/NpPp4/1P1b1Pp1/4r1P1/R4KP1/R7 w - -|a5c6 e3f3
Sw0qT|2079|lure|r6k/ppp3pB/3p4/2q5/2n5/2PQ4/PP3rPP/1K2R2R w - -|e1e2 f2e2 d3e2 h8h7 e2e4 h7h8
btrh1|2079|lure|1r3r1k/1p4q1/1bp3n1/p5Q1/4B3/7P/PP3PP1/3R1RK1 b - -|f8f6 d1d7 g7d7 g5f6 d7g7 f6g6 g7g6 e4g6
vG08B|2081|lure|r2r4/3Pkppp/p1b1p3/1p6/3R4/1PN5/1PP2PPP/3R2K1 w - -|c3e4 e6e5 d4d2 c6e4
xCb6T|2083|mate|r1q1k2r/1ppb1pp1/p1np4/2b5/4PNnp/P1NP2KP/BPP3P1/R1BQ1R2 w kq -|g3f3 c6d4
0Hlw4|2084|free|3r1rk1/pQ3ppp/8/4p3/8/2b2NPb/PPn1PP1P/R1B3KR w - -|c1g5 c2a1 g5d8 f8d8 f3d2 c3d2
8tFls|2084|fork|r2qr1k1/2p2pp1/pbn4p/1p1b4/P3n3/2P2N1P/1PB2PP1/R1BQRNK1 w - -|a4b5 b6f2 g1h1 f2e1
oCsBz|2085|free|r2qkb1r/ppp1pp1p/2n2p2/1Q3b2/3Pp3/2N5/PPP2PPP/R3KBNR b KQkq -|a8b8 b5f5 c6d4 f5e4 f6f5 e4d3
GJaHe|2086|plan|1k1r2r1/p1p2p2/1p6/8/2P4q/1PB1Q3/P4PP1/R3R1K1 w - -|a1d1 d8d1 e1d1 h4g4 g2g3 g4d1
NQw0O|2086|plan|8/6pk/p1R5/5rP1/1P2p3/P2bB3/8/4K3 b - -|f5f3 g5g6 h7g8 e3c5
jP0y4|2086|lure|6k1/2R3p1/3BP2p/p2p1R2/3p2KP/8/6r1/5r2 w - -|d6g3 g2g3 g4g3 f1f5 c7c8 f5f8
IR0gs|2088|fork|6k1/2q3b1/2p1Q3/2Pn4/p2P4/P6R/5P2/1r3BK1 b - -|g8f8 e6f5 c7f7 f5b1
JbMge|2088|lure|Q7/p2pkp2/b3p3/8/3n4/P1N2P2/1qPKp1PP/R6R w - -|a8e4 d4b3 d2e3 b2c3 e3f2 b3a1
mV411|2089|mates|5r1k/p2R1q1p/1p3NpQ/2p1q1Pb/8/KP6/P1P5/8 b - -|c5c4 h6h7 f7h7 d7h7
9Txjf|2090|reveal|r3r1k1/q4ppp/pn1p1b2/1p1P1Q2/3P4/3BB2P/PP4P1/2R2R1K b - -|e8e3 f5h7 g8f8 f1f6 g7f6 h7h6 f8e8 h6e3
tlGZl|2092|trade|8/1rnR1pbk/1P6/P4pp1/8/1p6/1P6/2K5 b - -|h7g6 b6c7 b7c7 d7c7
G72Tu|2096|lure|r2q1r2/pppknQpp/3b4/8/8/2N5/PPPP2PP/R1B2RK1 w - -|f7g7 d6h2 g1h2 f8f1
QaFKH|2096|queen|6k1/1pp1b1Pp/p6P/5r2/6N1/2P4R/Pn3P2/5K2 b - -|e7c5 h3h5 f5h5 g4f6 g8f7 g7g8q
vTeJT|2096|trade|r4rk1/1p1qbppp/pN3n2/5bB1/P2p4/1B1n1N2/1P1Q1PPP/R3R1K1 b - -|e7b4 b6d7 b4d2 d7f6 g7f6 g5d2
Vnmky|2097|fork|2r5/pp5k/4Nr2/6R1/1b6/1P6/P5PP/R5K1 w - -|e6d4 b4c3 a1d1 c3d4
XD00a|2097|plan|6k1/5p2/p5pP/Pp1Bp1q1/1P2P2N/6P1/4QPK1/2r5 w - -|h4f3 g5h5 g3g4 h5g4
SET0y|2098|pin|1r4k1/p4p1p/2R3p1/P2Pq3/2b5/6P1/3Q1PBP/1r2R1K1 w - -|c6c8 g8g7 g2f1 b1e1
fKSun|2098|queen|1r4k1/5pp1/2R1p2p/4N3/3PQ3/4P1P1/1p3PKP/2q5 w - -|c6c2 b2b1q c2c1 b1e4
dWFXr|2100|pin|r1bqk2r/pp3ppp/2np1b2/1B1Np3/4P3/5N2/PPQ2PPP/R3K2R b KQkq -|d8a5 b2b4 a5d8 b5c6 b7c6 c2c6
5L5rC|2101|trade|rnbqk2r/1pp2pp1/p3pn1p/3P4/Pb1P3B/2N5/1P2PPPP/R2QKBNR b KQkq -|f6d5 h4d8 d5c3 d1b3 c3d5 e1d1
TkCJ1|2101|mates|r3rnk1/pR4Rp/2p1b3/4N3/2Bq4/4p3/Q4P2/6K1 b - -|g8h8 g7h7 f8h7 e5g6 h8g8 c4e6 e8e6 a2e6
UBCaz|2102|skewer|r4rk1/p4pp1/b1p1pb1p/3pN3/1q6/PPN3Q1/2P2PPP/3RR1K1 b - -|b4a3 d1a1 a3b4 a1a6
O9tq6|2103|reveal|r4r2/p1p2Npk/1p1b3p/8/4Q3/5R2/4KPq1/4R3 b - -|h7g8 f7h6 g7h6 f3f8 g8f8 e4g2
OmqZV|2103|reveal|4r1k1/7p/3bp3/3pN2p/2pP1Qn1/2P5/2q3P1/5RK1 b - -|e8f8 f4g5 c2g6 f1f8 g8f8 e5g6
UcekM|2103|skewer|5rk1/1Q2nppp/4p3/3pP1B1/qP6/8/P1r2PPP/RN2K2R w KQ -|g5e7 c2c1 e1e2 c1h1
c4sUr|2104|mates|r1b4r/p1pp4/7p/1Bp5/kP2q2P/2Q5/P1n3P1/R5K1 b - -|a4b5 c3c5 b5a6 c5a5 a6b7 a5b5
UM9UM|2106|reveal|3r4/3k4/p1n1PQ1p/1pq2Pn1/3p4/1P5P/P3N1PK/3R4 b - -|d7c8 e6e7 c5e7 f6c6 e7c7 c6c7
0CNfH|2107|reveal|2r1r1k1/1p4p1/5p2/pP1Nn3/P2Q3P/2PBR3/3K2q1/3R4 w - -|e3e2 e5f3 d2c1 e8e2
U2nJ6|2107|queen|1r4k1/2r3pp/p2R1p2/8/2p5/8/PP3PPP/2R3K1 w - -|b2b3 c4b3 c1c7 b3b2 d6d1 b2b1q c7c8 g8f7
U23DA|2108|trade|r4rk1/ppp2ppp/2npb3/8/1PR2PqN/PB2P3/6PP/1N2QRK1 w - -|f4f5 e6c4 h2h3 g4e2 b3c4 e2c4
h6g3M|2108|pin|2br1r2/Rp2q2k/6p1/2p4p/4P2P/2PBQ3/2PK4/6R1 w - -|e4e5 c5c4 g1g6 d8d3 c2d3 h7g6
1jV5K|2109|mates|4r3/pp3rpk/4p2p/n2pPP2/b2Pq3/P3B2Q/1P6/K5RR b - -|e4f5 h3h6 g7h6 h1h6
FPyZT|2109|fork|r2q1r1k/ppp1n1p1/2npb2p/2b1N3/4P2N/1BP5/PP3PPP/R1BQ1RK1 b - -|e6b3 e5g6 h8h7 g6f8
KjGeP|2110|mates|8/3k1pr1/Q3p3/P4p2/1P1PnPrP/5R1K/6N1/8 w - -|g2e3 g4h4 h3h4 g7h7
E00ge|2112|lure|r1br2k1/p4ppp/1pnN1n2/2p1b3/2B1p3/1N2B3/PPP2PPP/2KR3R w - -|c4f7 g8f8 d6c8 f8f7 d1d8 c6d8
QeDKB|2112|plan|5rk1/pp3ppp/2p3q1/3pr3/PP1Nn3/2P1PQ1P/3P2P1/3R1RK1 w - -|d4f5 e4g5 f3g4 h7h5 g4g5 g6g5
q7pQV|2112|pin|r3k2r/ppp1b1pp/2n1Rp2/2qp4/1P6/2NP1PP1/P1P3KP/R3Q3 b kq -|c6b4 d3d4 c5c4 e6e7
0slph|2113|plan|7r/1kq2pp1/1ppb3p/8/4QR1P/6P1/PPPr2BK/R7 w - -|f4f7 d2g2 h2g2 c7f7
8eSQj|2113|reveal|4r1k1/5p1p/2Qp1Ppb/1p2q3/1Pp5/r2p3P/B5P1/R4R1K b - -|c4c3 a2f7 g8h8 a1a3
EXrPZ|2113|fork|2k5/p1pq2pQ/Pp6/3pb3/1P6/2P4P/6P1/4B1K1 b - -|d7c6 h7f5 c8d8 f5e5
cerpo|2113|mate|2rr4/1B1k1p2/p2Pb3/Q1p1p1q1/6p1/7p/1KP5/3R1R2 b - -|c8b8 a5a4
u0b8z|2113|mates|3Q4/5Np1/4p1qk/1b1pP3/1b1P2P1/4P2P/1r6/4R1K1 b - -|g6f7 d8h4 f7h5 h4h5
0DF9D|2114|lure|8/pp3k2/1bp2pp1/1q1prb1p/8/2P4P/PPBQ1PP1/R4RK1 w - -|b2b3 e5e2 d2h6 f5c2
4LkCs|2114|pin|2rr2k1/pp3ppp/2p2bb1/8/6Q1/1BN4P/PP3qP1/3RR2K b - -|h7h5 g4g6 f6c3 b2c3 d8d1 e1d1
RsSqv|2114|pin|8/2r3kp/6q1/p7/5p2/1P2p2P/4Q2K/4RN2 w - -|e2g2 c7c2 e1e2 g6g2 e2g2 c2g2 h2g2 e3e2
S9ZjA|2114|plan|8/5p2/6p1/3K3p/5k2/5P2/6PP/8 w - -|d5d4 h5h4 d4d3 h4h3 d3e2 h3g2
eSY1C|2114|queen|k7/1p2P1p1/p1p5/8/7P/6PQ/P1r2q2/6RK b - -|f2f3 h3g2 c2g2 e7e8q a8a7 g1g2
RfwtZ|2115|trade|4rbk1/pp1nr1p1/1n2P2p/2pP3q/2P2p2/1P2RN1P/PB1Q1PP1/4R1K1 w - -|e6d7 f4e3 d7e8q e3d2 e8e7 f8e7
DrimI|2116|skewer|8/pR3k1p/2rP1p2/2P1b1p1/8/7P/P4PP1/6K1 b - -|f7e6 b7e7 e6d5 e7e5 d5e5 d6d7
Uc8Xq|2117|plan|3k1r2/pp2n1pp/6r1/2qpP3/6Q1/1P1P1N2/P4PPP/R4RK1 w - -|f3g5 f8f5 g5e6 g6e6
ohlYy|2117|plan|r2q1r1k/pp1n2bp/2p1Q1p1/8/2P3n1/1PN1P1P1/PB3PBP/R3K2R w KQ -|e6g4 d7e5 g4e2 e5d3 e1f1 f8f2 e2f2 d3f2
NGY3f|2118|lure|2b2r2/r4pkp/3q2p1/1p1BR3/p2P4/P7/1PPQ1PPP/R5K1 w - -|a1e1 f7f6 e5e8 d6d5 e8f8 g7f8 d2h6 a7g7
PKIS4|2120|mates|3rr3/6pp/5n2/3p2q1/7k/5QP1/P1P2P1P/4R1K1 b - -|h4h3 g3g4 h3h4 f3g3
X70yk|2120|mate|4r1k1/p1B2ppp/bp4n1/2b5/B3n3/P5NP/1r2N1P1/R3RK2 w - -|a4e8 e4d2
gBJOw|2120|trade|r2q1r2/pp3pk1/1np1pnpp/5RN1/3P3Q/1BN5/PPP3PP/R5K1 w - -|f5f6 h6g5 h4g5 d8f6 g5f6 g7f6
rLBkP|2120|mates|r2qr1k1/5pp1/2pp1n2/1pb2PP1/p3P3/P1P2Q2/BP3PP1/R3K2R b KQ -|f6e4 h1h8 g8h8 f3h5 h8g8 h5f7 g8h8 f7h5
1Uebh|2123|pin|3r4/p3rk2/3p2R1/1ppP1K2/5P2/8/P7/6R1 b - -|f7e8 g6e6 e8d7 e6e7 d7e7 g1g7
JNaOe|2123|mate|r6r/5Q1p/2k3p1/5n2/2Pp4/P7/1P3PPP/6K1 b - -|c6c5 f7c7
LMYYh|2124|free|3r2k1/2p2ppp/1nP5/5q1P/1Q2P3/rpB5/4B3/1K4NR b - -|a3a4 e4f5 a4b4 c3b4
LoLka|2124|fork|2r3k1/5p2/6p1/pq4P1/3Qp1Pp/2P5/PP6/2K4R w - -|h1h4 b5g5 c1b1 g5h4
YeUfL|2124|mates|7r/1p6/p1r4p/q4p2/1kP2P2/8/1QK4P/3R4 b - -|b4c4 b2b3 c4c5 d1d5
cgkKU|2125|skewer|2kr3r/pp3pp1/2n4p/4Pp2/Nq3P2/1b3N2/4Q1PP/RR5K b - -|b3c4 e2c2 c4d3 c2c6 b7c6 b1b4
fmhNf|2125|lure|8/5p2/5kp1/2P5/2P5/1K3P2/p1N1r2p/3R4 w - -|d1h1 e2g2 b3a2 g2c2
qpeOt|2125|trade|4k2r/pp3ppp/4p3/3bPP2/nq1p2PP/2rB4/PPP5/KR2Q1R1 b k -|c3a3 b2a3 b4a3 d3b5 e8e7 e1b4 a3b4 b1b4
wWc0P|2125|fork|3r1k2/1q4bR/4p1Q1/5p2/p1p5/P3pPP1/1P4K1/R7 w - -|g6e6 b7b2 g2h3 b2a1
xQ5al|2125|mates|r3k2B/pp3p1p/2p3p1/3p3n/5Pbq/1P6/P1PNP1KP/R1Q3NR w q -|g1f3 h5f4 g2f1 g4h3 f1g1 f4e2
xFKPX|2126|trade|r2qr1k1/1b1n1pBp/1p4p1/pPp5/4P2N/4n1P1/P2N2BP/R2Q1RK1 w - -|d1f3 e3f1 a1f1 g8g7 f3f7 g7h8
1hmrc|2127|lure|r5k1/pq4bp/b5p1/3p1p2/3Bp3/1PPpQ2P/P4PP1/2R1R1K1 w - -|c3c4 f5f4 e3f4 g7d4
yvLPz|2127|reveal|r1b1qrk1/2pn2pp/ppN1p3/6B1/3Pp3/2P5/P1P2PPP/R2QR1K1 w - -|e1e4 d7f6 g5f6 e8c6
1teDI|2130|mates|3kq3/1p4QR/4b1p1/3p1pN1/3n4/pP6/P4PP1/1Kr4R w - -|b1c1 e8c6 c1d2 c6c2 d2e3 c2c3 e3f4 d4e2
OFSAP|2131|fork|r1b2rk1/p2nbppp/4pn2/q2pN3/2pP1BP1/2P1P3/P1B1QP1P/RN2K2R b KQ -|f6e4 e5c6 a5b6 c6e7
Vg1lW|2132|plan|8/5R2/4Bpkp/4p3/2PpP2P/3n2P1/5r2/6K1 b - -|f2f3 h4h5 g6h5 f7g7 f3g3 g7g3
wj0wa|2132|mates|N4k1r/pp1Q1ppp/8/3p4/3bnB2/2q2N2/P1P3PP/RR4K1 w - -|g1f1 c3c4 f1e1 d4f2 e1d1 c4f1 f3e1 f1e1
5lHXT|2133|free|2r3k1/1bq2rpp/p2p1b2/1pn1pPB1/2n1P2P/2N2B2/PPP5/1KNR1QR1 b - -|b5b4 f1c4 b4c3 g5f6
bwJPl|2133|mates|6k1/pQ3pb1/1p4p1/6B1/1q4n1/1NN2p2/1PP5/2K1rB1R w - -|c3d1 e1d1 c1d1 g4f2 d1c1 b4e1
9EPQH|2134|plan|4r1k1/3Q1p2/2p2r2/2b1p1pp/P3P3/2NR1B1P/5PK1/2q5 b - -|e8e7 d7c8 g8g7 d3d8
spL0z|2134|lure|r5k1/1q3p1p/1P1Qp1p1/3p4/8/4R2P/5PP1/6K1 b - -|b7b8 e3a3 b8d6 a3a8 g8g7 b6b7
ntuvh|2135|reveal|r4rk1/ppp2pp1/1bn2q1p/4p3/1PB2nb1/1QPP1N2/P2N1PPP/R1B2RK1 w - -|d2e4 f4e2 g1h1 f6f3
D2ULz|2136|trade|1k1r2r1/p4q2/Bppn1p2/1nNp4/1Q4P1/5P2/PP4K1/2R1R3 w - -|a6b5 b6c5 b4c5 c6b5
jJiCU|2137|plan|8/8/7p/4k3/4ppPP/8/3K1P2/8 w - -|d2c3 f4f3 c3d2 e5f4
P7nUe|2138|queen|rkb1Q3/p3p2R/6p1/1B4b1/3q4/2p5/PPP2PP1/R3K3 w Q -|a1d1 d4d1 e1d1 c3b2 d1e2 b2b1q
rvIkq|2138|queen|4r1k1/5p1p/p2P1bp1/q1p5/2p1B3/5Q2/5PPP/3R2K1 b - -|c4c3 d6d7 e8e6 f3f6 e6f6 d7d8q a5d8 d1d8
Xk1Hu|2139|lure|r1b5/pp3pkp/2p2qp1/P1n1Q3/2BN4/2n2P2/1PP3PP/R5K1 w - -|e5c5 b7b6 c5c6 f6d4
DxaqC|2140|fork|5rk1/pp1q1r1n/2p1b2p/2PpN3/1P6/4p1P1/P1QNBb1P/3R1R1K b - -|d7c7 c2g6 g8h8 g6e6 f7f6 e5g6
HX8vK|2140|free|r2n1rk1/p5pp/1p1b1q2/2pQ4/3p4/P4P2/1P2BP1P/R1B1R2K b - -|g8h8 d5a8 f6h4 f3f4 h4f2 c1d2
58q3X|2141|mates|5k2/1b1Rbp1r/1qn1Q1pP/pB4P1/4P3/1NP5/2P2R2/2K5 b - -|b6f2 e6e7 c6e7 d7d8
9Z1XK|2141|plan|r1bq1k1r/pp2bp1p/4pp2/1B1pN3/3P1P2/8/PP4PP/R2Q1RK1 b - -|d8b6 d1h5 f6e5 f4e5
lKdoy|2141|plan|2b5/2B1k3/P1B4p/1P3pp1/3b4/3p1P1P/6P1/5K2 w - -|f1e1 d4c3 e1f2 d3d2 f2e2 c8e6
uonkf|2142|lure|rnbq1rk1/pp1nppb1/6p1/4p1N1/2B2P2/2pQ4/PPP3P1/R1B1K2R b KQ -|d7f6 c4f7 f8f7 d3d8
81bzn|2143|fork|7Q/8/1k6/6K1/5P2/8/1n4P1/2q5 b - -|b2d3 h8d8 c1c7 d8d3
yHRtr|2143|fork|3q2k1/5p2/6bp/1B1pb3/3R4/Q4PP1/1P6/6K1 w - -|d4a4 d8b6 g1g2 b6b5 a4a8 g8h7
ikNOb|2144|skewer|4r3/3q1kp1/p4pQ1/8/2P5/8/P1B2P2/5K2 b - -|f7e7 g6g7 e7d8 g7d7 d8d7 c2a4 d7d8 a4e8
5VJFz|2145|mates|8/4ppk1/3p2P1/3P2Pp/4PK1r/8/8/4R3 w - -|f4f5 e7e6 d5e6 f7g6
UTsSJ|2146|queen|4k3/1RB1b3/3p1p2/P2P4/8/1P2pr2/1K6/8 w - -|b2c2 e3e2 c2d2 f3e3 d2e3 e2e1q
z4ERh|2146|reveal|2k3r1/4bp1p/2p1p3/p1p2P2/P1P1Pqr1/1P1PpN1Q/4R1P1/5RK1 b - -|g8g7 f3h2 g4g3 f1f4 g3h3 f5f6 e7f6 f4f6
EF5DC|2147|mates|3rk2r/pQp1nppp/8/4Pb2/2p5/B1n2N2/P3PPPP/2K2B1R w k -|e2e3 d8d1 c1b2 c3a4
sFoYP|2147|mates|8/5p2/1ppN1P2/2p1n3/p3P3/PkP5/1P6/1K6 b - -|b6b5 d6b7 b3c4 b1c2 b5b4 b7d6
1p18u|2148|pin|3r4/p3q1k1/4Pppp/3p1p2/2Q4P/6P1/PP3PK1/3R4 w - -|d1d5 e7b7 e6e7 d8d5 c4c7 b7c7
FWboE|2148|reveal|5rk1/pp1b2p1/4p1r1/3pR3/3N3p/2P1Q1Pq/PP2RP1P/6K1 w - -|e5h5 h4g3 h2g3 h3h5
E8YvO|2149|skewer|8/5k1r/1R6/1p3n2/6P1/1K6/PP6/8 b - -|f5e3 b6b7 f7g6 b7h7 g6h7 b3b4
PWS36|2149|fork|r3k2r/pQ2nppp/4p3/q1bpP1B1/8/3B1N2/P4PPP/5RK1 b kq -|a5d8 b7b5 d8d7 b5c5
9rpXJ|2150|mates|6k1/5p2/3NpQp1/4Pn2/p2q1P1p/P6P/1P4P1/6K1 w - -|g1f1 f5g3 f1e1 d4e3 e1d1 e3d3 d1c1 g3e2
2L2HI|2152|trade|3R4/2K1P3/4r3/8/2nP3B/pk4P1/3n1P2/8 w - -|e7e8q e6e8 d8e8 a3a2 e8b8 b3a4
RJGxr|2152|mates|5r1k/3q1R1p/p1np2P1/1p4P1/3p3Q/2P4r/PP5P/5R1K b - -|h3h4 g6g7 h8g8 g7f8q
EmSAW|2153|queen|7k/7P/2r3P1/5PK1/8/8/8/8 b - -|h8g7 f5f6 g7h8 f6f7 c6g6 g5f5 h8h7 f7f8q
YDR7C|2153|plan|r4r2/p5k1/2QR1q2/2p5/5p2/8/PPP2PPP/2K5 b - -|f6e5 c6c7 f8f7 d6g6 g7g6 c7e5
kJdiO|2153|fork|8/2p2kpp/1pn1rp2/p2nN3/3P4/P4N2/1P3PPP/2R2K2 b - -|f6e5 f3g5 f7e7 g5e6 e7e6 c1c6
nlCTh|2153|mates|1r3bkr/2p2p1p/p4P1B/1q2pP2/8/5K2/Pp3P2/1R4R1 b - -|f8g7 g1g7 g8f8 g7g8 f8g8 b1g1
wLrLX|2153|free|8/6kp/p5p1/1qPQ1p2/8/8/PP2rPPP/R1R3K1 w - -|c5c6 b5d5 c6c7 d5d4
1yeRt|2154|pin|3r2k1/p2q2pp/2pQ4/5p2/5B2/2P2N1P/Pr3KP1/3R4 w - -|d1d2 d7d6 f4d6 b2d2 f3d2 d8d6
2AB2X|2156|mates|1k2r3/p1p5/1p3q2/8/3P4/2RQn1pP/PP4P1/4R1K1 w - -|e1e3 f6f2 g1h1 f2e1 e3e1 e8e1 d3f1 e1f1
XQ3yN|2157|reveal|5r2/pp2k1pp/2pr4/8/4n2n/1B2B3/PPP3PP/4R1KR b - -|d6g6 e3g5 g6g5 e1e4
mDgB1|2157|mates|2rr1k2/1p3p1Q/3qp1p1/3p4/2n4R/P1P4P/1P3RP1/7K b - -|c8c7 h7h8 f8e7 f2f7 e7f7 h4h7
IKSyi|2158|plan|8/6p1/4Qp2/P5p1/3p2k1/3b4/3K1R2/1q6 b - -|g4h5 e6h3 h5g6 h3d3 b1d3 d2d3
rhpIT|2158|reveal|r1b4r/1p1nk1p1/p1p2qBp/3Pb3/2P1RP2/8/PPQ3PP/4R1K1 b - -|f6g6 e4e5 d7e5 c2g6
h3ICt|2159|reveal|r1b1kb1r/p5pp/3p1p2/q2np3/4N3/4BQ1P/P4PP1/1RR3K1 b kq -|d5e3 e4f6 g7f6 f3a8
m5zPu|2159|fork|8/p3kr1p/1pb4R/2p1B3/3n4/6P1/PP1R2KP/8 w - -|g2g1 d4f3 g1g2 f3e5
jbU6Z|2160|fork|5br1/1R6/p3R2p/3N1ppk/3B2P1/3n4/P1r2P1P/6K1 b - -|h5g4 d5e3 g4h5 e3c2
ueT0s|2161|lure|r1bq1r1k/ppppn2p/6p1/3Q2N1/8/8/PPPP1PPP/R1B2RK1 w - -|g5f7 h8g7 d5d4 g7f7
2hIh6|2162|mates|7r/pQp2k2/3pn1p1/5b2/3n4/1P1p2R1/PB3PK1/3R4 w - -|b7a7 e6f4 g2f1 h8h1 g3g1 f5h3 f1e1 d4f3
EcnGv|2162|mates|kr6/1r3P2/p1p1p2p/q2p3P/2pP2p1/b1N1B3/1PPQ4/KR3R2 w - -|b2a3 a5a3 c3a2 b7b2 c2c3 a3a2
UOpiJ|2162|pin|8/p2r1p1k/6pp/8/4Q3/P7/3p1PPP/2rR2K1 w - -|e4f3 d7e7 g2g4 c1d1 f3d1 e7e1
BP0fA|2163|fork|8/3r4/p1p1k2p/4p1pP/P1n1PpP1/1NP1bP2/2KB4/3R4 b - -|e3d2 b3c5 e6e7 c5d7 e7d7 c2b3 c4e3 d1d2
P65xV|2163|trade|rr4k1/3P1pnp/1NR3p1/pBp5/P3ppPq/3Q3P/1P6/6K1 w - -|b6a8 e4d3 c6c8 h4d8 c8d8 b8d8
UrHfT|2163|lure|4r3/pp5p/3Q3k/2r3q1/3p3p/P1b3P1/2P2P1P/1R3K1R b - -|h6h5 g3g4 g5g4 d6c5 h5h6 c5d6
NXoWq|2164|fork|r3qk1r/ppb2p2/6R1/8/3NP3/5Q1P/P4PP1/6K1 b - -|a8d8 d4e6 f8e7 e6c7
rLZ7L|2164|mates|6k1/1p4pp/4p2r/7r/3pR3/1P1N3P/P1q3P1/4R1QK w - -|g1d4 h5h3 g2h3 h6h3 h1g1 h3g3 g1f1 c2g2
VXVsT|2165|pin|7k/6p1/2qPQp1p/8/1P6/7P/5PP1/r4BK1 w - -|b4b5 c6b5 g1h2 a1f1
vRQBf|2165|plan|3r4/6k1/p3p3/1P3p2/P1P3p1/6R1/2P5/2K5 b - -|d8c8 b5b6 g7f7 c4c5
U8mhe|2166|fork|8/5pkp/pb3Npq/1p6/8/PP3Q1P/3r1PP1/5RK1 b - -|h6g5 f6e4 g5d8 e4d2
qVnyK|2168|queen|1R6/3P4/5p2/2p2kp1/2Pr3p/P1K5/1P6/8 b - -|h4h3 d7d8q d4d8 b8d8 g5g4 d8h8
sXv3a|2168|plan|1r1k3r/pp3ppp/8/1Bpq4/QP1n4/8/P4PPP/3R1K1R b - -|c5c4 a4a7 d8c7 a7d4 d5d4 d1d4
SUR50|2169|plan|r1br4/p1q2ppk/1pn1p3/4P1B1/8/2P4P/P3QPP1/R3R1K1 b - -|d8d5 e2h5 h7g8 e1e4
sNBND|2169|fork|r2qk2r/ppp1b1p1/3p1n1p/3Pp3/4P3/P7/1P3PPP/RNBQ1RK1 b kq -|f6e4 d1a4 d8d7 a4e4
4jnvK|2170|reveal|2r3k1/2r2pbp/2n1p1pn/Q7/8/4PN2/PP3PPP/R1B3K1 w - -|a5b5 c6d4 b5f1 c7c1 a1c1 c8c1 f3d4 c1f1
Vha73|2170|fork|4r1k1/3q1pp1/6n1/pp1p3Q/3Pn3/P3N1Pp/1PR2P1P/6KB b - -|e8c8 h5d5 c8c2 d5d7 c2c1 e3f1
L3r9e|2171|lure|2k1r3/1p3n1P/p2p4/3QnP2/4p3/1Pq1B3/2P1BK2/R7 w - -|e2a6 e5g4 f2g3 c3e3 g3g4 f7e5
hZ41x|2174|plan|6k1/5pp1/p4r2/4Q3/P3p2p/1P2NqP1/2Pr1P1P/4RRK1 w - -|e3g2 d2f2 e5e8 g8h7 e8e4 f3e4 f1f2 e4d4
1l9g4|2176|lure|r4rk1/ppp1qppp/5n2/4b3/2BRP3/2N2Q1P/PPP2PP1/R5K1 w - -|c3d5 e7c5 d4d2 c5c4
3KkK1|2177|mates|r3k2r/ppp2ppp/2bbp3/3n4/1PBPq3/P3P1P1/1B3P1P/RN1Q1RK1 w kq -|c4d3 e4g2 g1g2 d5f4 g2g1 f4h3
iDDDX|2177|reveal|2r3k1/pp2bppp/4p3/1n6/Q2RP3/2q3P1/P4P1P/1RB3K1 w - -|b1b5 c3e1 g1g2 c8c1
L0xuZ|2178|mates|r1bq1k1r/3pn1pp/2n2p2/pNp1p3/2B1P3/P4Q2/2PB1PPP/R3K2R b KQ -|c6d4 f3f6 g7f6 d2h6 f8e8 b5d6
aRwDI|2179|pin|r4rk1/pp3qb1/4p2Q/8/5PR1/2P3P1/PP5P/4R1K1 b - -|a8e8 e1e5 f7d7 g4g7 d7g7 e5g5
nfKIY|2179|free|2r1r3/1p3pkp/p7/3p2P1/Q2P1b2/7P/PqBN1P2/R2R1K2 w - -|d1c1 f4d2 a1b1 b2c3
Mt523|2180|fork|r6k/pp3Qpp/8/4b3/4q3/2P1B3/P5PP/3R2K1 w - -|e3a7 e4a4 d1e1 a4a7
e40Zj|2180|plan|5k2/4b1R1/2r4p/4Bp1P/ppp2P2/P4K2/1PP5/8 w - -|g7g6 c6g6 h5g6 b4a3
sNmM2|2181|queen|8/4r3/P3Pk2/1R5p/2pp1KpP/8/5P2/8 b - -|e7e6 a6a7 e6a6 b5b6 a6b6 a7a8q
WwhyH|2185|pin|6k1/p1p4p/1p4p1/2bN1p2/2P2P1q/3Q3P/PP4PB/4rR1K w - -|h2g3 h4g3 d3g3 e1f1 h1h2 c5g1
lZSFr|2185|plan|r3r1k1/1pp2p1p/p1b3P1/8/2Pb3q/P2B3P/1PQ3P1/R1B2R1K w - -|g6h7 g8h8 d3f5 e8e1 c1g5 e1f1 a1f1 h4g5
eUQpn|2187|lure|1r5k/5q2/p2Q3p/2p2pP1/1pPn4/1P1P4/P5PP/4R2K b - -|b8e8 d6f6 f7f6 e1e8 h8g7 g5f6
DY565|2188|fork|r5k1/p4pp1/5n1p/2Qp4/8/2PP1P2/q5PP/3RB2K w - -|e1h4 a2a4 d1b1 a4h4
zEOnA|2189|pin|2kr3r/pp2pQ1p/2p5/6p1/8/4P3/Pq3PPP/2RR2K1 b - -|d8d7 f7e6 h8d8 d1d7 d8d7 c1d1
XMcU6|2190|mates|r7/2q1bk1R/5n2/p3p3/1pp2p2/2P5/PPQ5/2K3R1 b - -|f6h7 c2g6 f7f8 g6g8
gQMUG|2190|pin|4r1k1/1b3ppp/p4bn1/1p3N2/6Q1/1Bq1B1P1/P6P/3R2K1 b - -|h7h6 g4g6 g8h8 g6f7
func7|2191|plan|8/6p1/2k1p1p1/K2p1p2/3P1P1P/4P1P1/8/8 b - -|c6d6 a5b6 d6d7 b6b7 g6g5 f4g5
Te5S2|2192|plan|8/1p4kp/p1p3p1/P2p4/1P1PqpQP/2P4P/6PK/8 b - -|e4f5 g4f5 g6f5 h2g1 g7h6 g1f2
UQtnA|2192|skewer|8/8/3k1p1p/1p3Bp1/1P1P2P1/Pb1K2P1/8/8 w - -|d3e4 b3c2 e4e3 c2f5 g4f5 h6h5
CR1Q6|2193|fork|r7/pbpR4/3bN1pp/1p5k/4p2P/4P1P1/P4P2/6K1 b - -|a8e8 e6g7 h5g4 g7e8 b7c6 d7d8
k5YKU|2193|trade|5r1k/1b1q2r1/p3p1Q1/1p2B3/2pP4/2R5/PP3PPP/6K1 b - -|h8g8 e5g7 d7f7 g6f7
1wzdO|2194|skewer|6R1/p4k2/1p6/3p4/7P/3K4/r4PP1/8 w - -|g8g3 a2a3 d3d4 a3g3 f2g3 f7e6
zu7fQ|2194|lure|8/p7/8/3k4/4p1r1/1P1p4/P2N1Kp1/6R1 w - -|g1g2 e4e3 f2e3 g4g2 e3d3 g2g3 d3e2 d5d4
8XmhX|2195|mates|r3k2r/ppp1qp2/2np1N2/2b3B1/2B1n1b1/8/PP1Q1PPP/R4RK1 b kq -|e8f8 g5h6 h8h6 d2h6
3SOIG|2196|pin|1r4rk/4RQpp/pp3p2/8/3B1Pq1/P3RbP1/P6P/6K1 b - -|b8d8 e7e8 f3d5 e8g8 d8g8 f7d5
Ei8CN|2197|mates|r7/p1p4R/3qkp2/2pPp3/2Q5/3P1p2/PrP2K2/8 b - -|d6d5 c4g4 f6f5 g4g6
bi1Nc|2197|mates|5b1k/7p/p3pQp1/1pq1P3/8/8/PPr3PP/5R1K b - -|f8g7 f6d8 g7f8 f1f8 h8g7 f8g8 g7f7 d8e8
JTtQT|2198|lure|4r1k1/1bp2pp1/p6p/1p3n2/3r1BR1/1B1P4/PP3NPP/3R3K w - -|h2h3 h6h5 g4g5 d4f4
qnSN3|2198|reveal|2r1r2k/2B4p/p4bp1/1p2pp2/8/1P4P1/P4P1P/2RR2K1 b - -|e8e7 c7e5 e7e5 c1c8
umiaA|2198|mate|6k1/6p1/1p1b2p1/4npK1/P1P1p2P/6P1/P2B4/3B4 w - -|d2f4 d6e7
aL18A|2200|trade|5rk1/p4pp1/1p2q3/2pNn3/2PnP1Pp/1P1Q1P2/P5KP/3R1R2 w - -|d5f4 e5d3 f4e6 d4e6
pDNTK|2200|lure|6k1/2r2r1p/1Q3ppR/pp2p3/3nP3/Pq4P1/1P2BPK1/3R4 b - -|d4e2 b6b8 f7f8 b8c7
CFOYp|2201|fork|3r2k1/5p1p/Q1P1p1p1/5q2/1P1r2n1/2R5/P3NPPP/4RK2 w - -|c3f3 g4h2 f1g1 h2f3 g2f3 f5f3
J5nU5|2201|fork|6k1/1b6/p3P2p/3p3q/2pP1Q2/PpP3P1/1P5P/6K1 b - -|h5g5 f4b8 g8h7 b8b7
X1nUS|2201|lure|r1b1kb1r/pp1ppppp/8/4P3/5P1q/1NNP3P/PP1K1nP1/R1B1Q2R b kq -|h4f4 d2e2 f4e5 e2f2
hFQ8J|2201|reveal|3r2r1/ppp4p/4k3/2b1p3/4P1p1/2NP1P1b/PPP2K1P/R2Q2R1 w - -|f2e2 g4f3 e2d2 g8g1 d1f3 h3g4 a1g1 g4f3
mV84F|2202|plan|8/5p1p/4p1pk/4Q3/6P1/7P/5P1K/1q6 b - -|b1b6 g4g5 h6h5 e5f4 b6b4 f4b4
Og03v|2203|pin|8/1pQ3qk/pP5p/P3p3/4p3/7P/5P2/5K2 b - -|h6h5 f1e2 h7g6 c7g7 g6g7 e2e3
YGiHH|2203|pin|5rk1/1p3p1p/6p1/p1nB4/P2p4/2p2QP1/1q3P1P/4R1K1 b - -|d4d3 e1e8 g8g7 e8f8 b2c1 g1g2
2i3iD|2204|plan|8/p2b4/3Pp1kp/3pP3/2p5/2P4P/5KP1/3B4 w - -|f2f3 g6f5 d1c2 f5e5
tLntG|2206|skewer|2R2bk1/p2B3p/4P1p1/8/8/5b2/P2K1Q2/7q w - -|c8c1 f8h6 d2d3 h6c1
pA0QM|2207|mates|1r3r1k/3p2p1/7p/2p5/2QpBq2/3P4/2P2PPP/1R3RK1 w - -|c4c5 f4f2 f1f2 b8b1 f2f1 b1f1
rSLpN|2207|fork|3Q4/5p1k/5n1p/2Bpq3/4pnp1/P6P/3N1P1K/4RB2 w - -|f2f3 f4e6 h2h1 e6d8
HWpmG|2208|reveal|q4rk1/1bpp1ppp/5b2/r2P4/1P6/2N1P3/B1Q3PP/R4RK1 b - -|f6c3 a2b1 g7g6 a1a5
kArnU|2208|skewer|1k3r2/ppp4p/3b2p1/5B2/3P2Q1/7P/PP4Pq/R3RK2 w - -|e1e6 h2h1 f1e2 h1a1 g4e4 a1b2
mB13Z|2208|mates|6k1/6p1/6Qp/p7/P5N1/7P/1p3PPK/3q4 b - -|b2b1q g4f6 g8h8 g6e8
8vMJ0|2209|fork|8/8/1Pb2p2/4pp1p/5P1P/5kP1/3KN3/8 b - -|e5e4 e2d4 f3f2 d4c6 e4e3 d2c2 e3e2 c6b4
hb3vv|2210|mates|3r1r2/pp3pkR/3pb3/6P1/4pP2/1P2P3/P1P3P1/2K4R b - -|g7g6 g2g4 e6g4 h1h6 g6f5 h6f6
DWHfN|2211|mates|3q2rk/ppr1bR1p/2n1Q1pB/3pP3/3Pp3/4P2P/PP4P1/5RK1 b - -|d8d7 h6g7 g8g7 f7f8 e7f8 f1f8 g7g8 f8g8
1dZXJ|2213|mates|1k1r3r/1pp3Q1/p4p2/4p3/1bqpP3/7P/3B1PB1/RN2K2R w KQ -|d2b4 c4c1 e1e2 d4d3 e2f3 c1f4
GrHOi|2213|plan|4rr1k/pp4q1/7p/3p2bQ/8/2P1p1P1/PPB2R1P/5R1K w - -|f2f7 f8f7 f1f7 e3e2
Z5OS2|2213|lure|4r1k1/N1r2p1p/5npB/1p6/1q6/1P5Q/P4PBP/R5K1 w - -|a7c6 e8e1 g2f1 c7c6 a1e1 b4e1
2eSPK|2214|fork|2r2r2/2qR1p1k/p3p1pP/2p1p3/2B2nNQ/Pp6/1P3P1P/6K1 b - -|c7d7 g4f6 h7h8 f6d7 g6g5 h4g4
Hm4LF|2215|lure|8/5pk1/7R/4PK1p/5P2/7r/8/8 w - -|f5g5 h3g3 g5h4 g7h6 h4g3 h6g6 g3h4 g6f5
ssLOF|2215|plan|2r2rk1/1p2ppbp/p2p2p1/3P2n1/1PP1PP2/4N1nq/3N3P/1RBQ1RK1 w - -|h2g3 h3g3 g1h1 g3h3
2uzPz|2217|lure|r3r1k1/pp2qpp1/2pp3B/2n2P2/2P3Qn/P1PB4/5P1P/R4R1K b - -|e7f6 h6g7 f6g7 g4h4
cIN0G|2217|mates|6r1/pp4qk/3p3p/5p2/7r/2PPP3/PP1Q1RBP/6RK w - -|d2e2 g7g3 h2h3 h4h3 g2h3 g3g1
TbIiE|2218|plan|5rk1/6p1/p4q1p/3pN3/PQpPbN2/4P1P1/1P5P/6K1 b - -|g7g5 e5d7 f6f5 b4f8 f5f8 d7f8
2VRLw|2219|pin|4qrk1/2p3pp/p7/1pbp1b2/3B4/P4N1P/1P1Q2P1/RN2K3 w - -|e1f1 f5h3 d4c5 f8f3
Rh0aL|2219|lure|rn1q1r2/ppp1bkpp/4b3/3nP3/2BP4/2N5/PPP3PP/R1BQK2R b KQ -|d5c3 d1h5 f7g8 c4e6 g8h8 b2c3
2yzFd|2220|reveal|k1q4r/4b1p1/pR1r1p2/P1p1pP1p/2P5/QNPnB2P/6P1/1R4K1 w - -|b3c5 d6b6 a5b6 e7c5 b6b7 c8b7 b1b7 c5a3
ATxrv|2220|reveal|1nr3k1/1q3p1p/3pN1p1/3N4/4Q3/1P6/1b3PPP/4R1K1 b - -|f7e6 d5f6 b2f6 e4b7
GBTK9|2220|plan|2rqkb1r/3p1ppp/p3p3/1p6/4b3/1B2B3/PPPQ1PPP/3R1RK1 b k -|f8e7 e3b6 e7g5 d2d4
xz3MS|2220|queen|8/R4pk1/3Pp2p/2Bq2p1/3P4/6P1/5P1P/6K1 b - -|e6e5 d6d7 g5g4 c5e7 d5d4 d7d8q
62mrb|2221|mates|2rr2k1/1b2bppp/p3p3/1p1qN2Q/3pnP2/3B4/PP4PP/R1BR2K1 b - -|e4f6 d3h7 f6h7 h5f7 g8h8 e5g6
rPQH6|2221|mates|4rk2/1Q3pp1/p3rq2/3p4/8/2PB3P/PP3PPb/R3R1K1 w - -|g1f1 f6f2 f1f2 e6f6 d3f5 f6f5
yNhAY|2221|free|8/5p2/4p3/4Pk2/5P2/4BBK1/r6p/8 b - -|a2e2 f3e2 f5e4 e2f3
5BOL5|2222|trade|5r1k/2pB4/1bp5/p5pp/P7/6B1/1Pn1rPPP/2R2RK1 b - -|c2e3 f2e3 b6e3 g1h1 e3c1 f1f8
IkMuo|2222|skewer|2r1k2r/p1b2pp1/4p1q1/1p1R2P1/2p1p1Q1/2P1B3/PPB3K1/5R2 w k -|d5d1 h8h2 g2g1 h2c2 f1f2 c2f2
WY0YZ|2222|reveal|3r1rk1/6p1/p4p2/1p6/3pQ3/P7/1PPq2PP/4RR1K b - -|d8e8 e4d5 g8h7 e1e8 f8e8 d5h5 d2h6 h5e8
YojZ1|2222|plan|r1b1k2r/pp3ppp/2n1pn2/3q4/3P4/1Q1B1N2/PP1B1PPP/R3K2R b KQkq -|c6d4 b3d5 f6d5 f3d4
NXfOh|2223|queen|1r5k/4NQb1/7p/4P3/4B3/2p3P1/3p3P/5qK1 w - -|g1f1 d2d1q f1g2 d1e2 g2h3 e2e4
2nRut|2225|free|r1b2rk1/ppp2ppp/8/q3p3/1nBPn3/P3P2N/2Q2PPP/R1B1K2R w KQ -|a3b4 a5a1 e1g1 a1c3
ebimP|2225|plan|8/pR2b3/P2p2r1/2pPpk2/3n2pQ/4B2P/2q2PP1/2N3K1 w - -|h4e7 d4f3 g2f3 g4f3 e7g5 g6g5
g07Sd|2226|free|8/8/p7/1p2kppp/R7/P2K1PPP/2p5/8 w - -|d3c2 b5a4 c2d3 e5d5
gRUYV|2226|trade|2kr3r/pp3Rpp/2nn3q/1N1Q4/7N/1P4P1/P1PP2KP/R7 w - -|h4f5 d6f7 f5h6 d8d5
1ebjC|2227|mates|2k4r/ppp4p/5Rpn/4n3/PQ6/BPN1q3/2r3PP/R6K b - -|e3c3 f6f8 h8f8 b4f8 c8d7 f8e7 d7c6 e7e6
ATaPq|2227|queen|r5R1/7P/8/2kp4/2p3P1/2n1PB2/2P2PK1/q7 b - -|c3b5 c2c3 b5c7 h7h8q
nDz7x|2227|skewer|8/r1k5/5R2/pp2K3/8/1P6/P7/8 b - -|a5a4 f6f7 c7b6 f7a7 b6a7 b3b4
zS2ZF|2227|fork|4r1k1/5ppp/3bpn2/8/1q2PN2/1B2BP1Q/Pr3P1P/3R2K1 b - -|h7h6 f4d3 b2b3 d3b4
zXIYq|2227|fork|3rr2k/1ppqb1pp/p1n3n1/P3ppN1/6Q1/1BPP3P/1P3PP1/R1B1R1K1 b - -|f5g4 g5f7 h8g8 f7d8 g8f8 d8e6 d7e6 b3e6
Rc3oD|2228|pin|4r2k/6pp/p1bq2r1/1p3p2/1P1P1P2/1Q2PB2/P6P/1R2R2K w - -|b3d1 d6d5 h2h3 d5f3 d1f3 c6f3
wylVO|2228|fork|r2n1rk1/pppbqpb1/3p3p/1P2P1p1/P2P1pn1/2PB1N2/3N2PP/R1BQ1RK1 w - -|e5d6 e7e3 g1h1 e3d3
NUlFB|2229|reveal|2kr1bnr/ppp1ppp1/2n5/5q1p/4N1b1/3B1N2/PPPP1PPP/R1BQR1K1 b - -|g4f3 e4d6 c8b8 d3f5 f3d1 d6f7
ka5Ke|2229|queen|8/8/2n4p/7P/P7/2KN4/3pk1P1/8 w - -|d3b2 c6e5 g2g3 e5d3 b2d3 d2d1q
3gyy1|2230|plan|5qk1/p1b5/7p/3P3N/2pQ1P2/2p3P1/Pr5P/4R1K1 w - -|d4c3 f8c5 e1e3 c5e3 c3e3 c7b6
6LHc2|2230|mates|5Q2/p1p4R/6p1/8/2b3kP/2q5/6P1/5K2 w - -|f1f2 c3d4 f2e1 d4e3 e1d1 c4b3
pIXhB|2230|pin|r4rk1/pp6/2pp3p/1q2ppp1/1Pb1P1n1/2PBPNB1/P3K1PP/R2Q3R w - -|h2h3 f5e4 h3g4 c4d3
kkdH7|2231|plan|8/3k4/3P2p1/KPP4p/7P/8/8/5b2 b - -|f1h3 b5b6 d7c6 a5a6 h3c8 a6a7
j4sRN|2232|pin|3r2k1/5p1p/3P2p1/2R5/2Q5/2p4P/P4PPK/4q3 b - -|e1f2 c5c8 f2f6 c8d8
611V7|2233|plan|r4r1k/7p/p3Qnp1/1pq5/2B5/2P5/P5PP/R2R3K w - -|c4b3 a8e8 e6d6 e8e1 d1e1 c5d6
HYdLB|2233|lure|8/2r5/R1p1p3/p1P1P2p/P2BkP2/2Kp4/7P/8 w - -|a6a5 c7d7 c3d2 d7d4
JovLt|2234|pin|8/8/3k4/3n3p/1pK4P/5p2/1R6/8 b - -|b4b3 b2d2 b3b2 d2d5 d6e6 d5d1
X0voB|2235|plan|r2r2k1/1b3pb1/p4nN1/1pq5/7Q/1B6/PPP3PP/R4R1K b - -|c5h5 b3f7 g8h7 g6f8 d8f8 f7h5
ePQAv|2235|plan|4R3/5p1k/2q3pp/8/p4P2/2P1Q1PP/PP5K/5r2 w - -|e3e4 c6b6 e4g2 f1f2 e8e2 f2g2
Ae22k|2236|fork|3r1knr/p1Q1b1pp/5p2/4p3/2B2q2/1PP4P/P2P1P2/RN2K2R w KQ -|b1a3 f4e4 c4e2 e4h1
S8tmI|2236|lure|5rk1/2p2rp1/7p/p2Pp1q1/Q3P3/1PR4P/1P4P1/2R3K1 w - -|c3c2 f7f2 c2f2 g5c1 g1h2 f8f2
bW5Kv|2236|skewer|5rk1/pp3p2/q2p2p1/3P3p/1P2pN1P/1Q2PnP1/P3KP2/2R5 w - -|b3c4 f8c8 c4a6 c8c1 f4d3 c1c2
Dn9aq|2238|reveal|8/3R1pk1/r4p2/b3p1pP/4N1P1/3P1PK1/1r6/2R5 w - -|c1a1 a5d2 e4d2 a6a1
DwdKI|2239|mates|4b1k1/5p2/1R2p1p1/p1B1N2p/2P4P/KPn1P1P1/3r1P2/8 w - -|b3b4 c3b1 a3b3 a5a4
Gs8gF|2240|trade|1rr3k1/p1Q2ppp/3p4/3N4/8/3Pb1P1/2K1N2P/7R w - -|e2f4 c8c7 d5c7 e3f4 g3f4 b8c8
Z6xno|2240|pin|r3r1k1/1p3pbp/p5p1/2pP4/P1q1nBP1/2N5/1P1Q1N1P/R3K2R w KQ -|f2e4 g7c3 b2c3 e8e4
7cyYa|2241|plan|1r1q1rk1/p1p2ppp/1pP5/2nQ2b1/1PB2P2/8/P1P3PP/R4RK1 w - -|d5g5 d8d4 g1h1 c5e4
8qnSu|2241|lure|4b3/2k5/3bPB2/1p1K1Bpp/1P6/7P/8/8 b - -|g5g4 f6d8 c7d8 d5d6
sxjOy|2241|mates|6k1/5p1p/6p1/1R6/4Pq2/1Q5P/BPr2PP1/2rR2K1 w - -|b3f3 c1d1 f3d1 f4f2 g1h2 f2g2
yF1Kz|2241|lure|2rr2k1/p4pbp/2QB1np1/8/2P5/2N1q3/PP2B3/1K1R3R w - -|c6a6 f6e4 c3e4 e3e2 e4d2 e2d3
jsT2X|2242|queen|1r2b1k1/5ppp/P3p3/2Q5/1P3q2/8/5PPP/4R1K1 b - -|b8b5 a6a7 b5c5 a7a8q g8f8 b4c5
Ls5gp|2245|mates|4rrk1/ppp2ppp/3b4/q7/4N2R/1P1PBQP1/1P5K/8 b - -|a5e1 e4f6 g7f6 h4g4 g8h8 f3f6
anxLr|2245|plan|2rqr1k1/ppp2ppb/3p1P1p/3Q2n1/2B2BP1/7P/PPP5/3R1RK1 b - -|d8f6 f4g5 f6g5 d5g5 h6g5 c4f7
pflI4|2246|fork|r5k1/pb3ppp/1p1q1b2/3p4/3PrB2/1Q1N2P1/PP3PKP/2R1R3 b - -|d6d7 c1c7 d7e6 c7b7 e4e1 d3e1
bgTgS|2247|reveal|3r3k/1pp2pq1/p1nb4/4pP2/4Q2N/2P5/PP4PP/3R1RK1 w - -|f1f3 d6c5 g1f1 d8d1 f1e2 d1d6
FysQH|2248|reveal|2r2r1k/1bq2pp1/pp2p3/3Pb3/4B3/P1NR4/1PQ2PP1/R6K b - -|f7f5 d5d6 e5d6 e4b7 c7b7 d3d6
38Jfn|2249|trade|1r6/5R2/8/2P5/1P6/2K5/4kp2/8 b - -|f2f1q f7f1 e2f1 c3c4
hYsxi|2249|skewer|r2q2k1/1p3rp1/p2Q1b1p/P1pn4/2N2B2/2P5/1P4PP/R4RK1 w - -|d6c5 a8c8 c5d6 c8c4 d6d8 f6d8
2uWX7|2250|fork|r7/5pk1/6q1/3QP3/1b1P3p/7P/6P1/5R1K b - -|a8e8 d5b5 e8a8 b5b4
56jbn|2250|plan|r4rk1/3nqppb/p3p2p/npppP2B/3P3N/1PP1P2Q/P5PP/R1B2RK1 b - -|e7g5 e3e4 g5h5 g2g4 h5h4 h3h4
oH3qV|2250|mates|6R1/2p2B2/2P2kPp/2PP4/7K/1r6/6P1/3r4 w - -|d5d6 d1h1 h4g4 h6h5 g4f4 h1h4 g2g4 h4g4
7geSc|2251|free|k3r3/8/p6R/8/1KP5/1P3r2/8/8 b - -|f3f6 h6f6 a8b7 f6f7
JArLZ|2251|mates|5Q2/ppp3pk/2n5/3p3q/8/5N2/PP1NrnB1/R5K1 w - -|a1e1 h5h1 g2h1 f2h3 g1f1 e2f2
CamGa|2252|pin|8/5p2/5kp1/5r1p/4R2P/5KP1/5P2/8 w - -|e4f4 f6e5 f3e3 f5f4 g3f4 e5f5
d6Xc2|2252|reveal|2bq1rk1/1r1nppbp/5np1/1BpP4/4PB2/1QN2N2/1P3PPP/R3K2R w KQ -|b3c2 f6h5 f4e3 g7c3 b2c3 b7b5
0jKYO|2255|lure|7r/1p4p1/p2p1k2/3p4/P2Pp1Nr/2P3R1/1Pn5/6KR b - -|f6g5 g4h6 g5f6 h1h4
3vhjb|2255|mates|3r4/pppb1p2/7p/4kP2/4N1nP/PP6/2B3P1/2K1R3 b - -|e5f5 e4g3 f5f6 g3h5
dmeJU|2256|fork|rnbqr1k1/p1p3pp/1p3p2/4N2B/2PP4/P1P1p3/6PP/R2Q1RK1 b - -|f6e5 h5f7 g8h8 f7e8 d8e8 d1f3
kmvY0|2256|lure|5rk1/6r1/p6R/1b6/1p1P4/1P3pQ1/1PP3PP/6K1 w - -|h6g6 f3f2 g3f2 g7g6
Bga8W|2257|mates|r2q3r/ppp1kp2/1b1p1N1p/4p1p1/8/2P2QP1/PP4PP/5R1K b - -|c7c6 f6d5 e7d7 f3f5 d7e8 f5f7
3GcSe|2258|skewer|1Q6/rB3pbk/p5p1/4p2p/4P3/2K2q2/PPP5/RNB5 w - -|c3d2 g7h6 d2e1 h6c1 b8a7 c1e3 a7e3 f3e3
WD7bc|2258|fork|3rr1k1/pp1n1pb1/1qp1p1pp/4P3/1PQnN1P1/P4N2/5P1P/2BR1RK1 w - -|d1d4 d7e5 d4d8 e5f3 g1g2 f3h4 g2h3 b6d8
fvG1M|2258|lure|2rqkb1r/1Q3pp1/4p2p/3nB3/8/8/PP3PPP/1K1RR3 b k -|f8b4 d1d5 d8d5 b7c8 e8e7 c8c7
RqIRW|2259|mates|6rk/p2P1Q2/1p4r1/8/8/1BP3Pp/P3qRKP/8 w - -|g2g1 e2e1 f2f1 g6g3 h2g3 e1g3 g1h1 g3g2
1dQmR|2260|lure|4Bk2/5ppp/1b6/3p4/3Pn3/q3PNP1/5P1P/5QK1 w - -|f1b5 a3a2 b5f1 f8e8
7MRBQ|2260|reveal|3qr1k1/p6p/Qn4p1/N1N2p2/8/P5P1/1b2nPBP/1R3K2 b - -|b2a3 a5c6 d8d2 a6a3
lyxVd|2260|mates|1r2r3/p4qbk/2p2p1P/3p1P2/1p1PnQ2/1B2P3/PPP2pR1/1K1R4 b - -|g7h6 f4h6 h7h6 d1h1 f7h5 g2g6 h6h7 h1h5
tIBOq|2260|mates|8/2q2p2/6k1/1Q6/4PRP1/2Pr2KP/8/8 w - -|g3h4 c7d8 g4g5 d8h8 h4g4 h8h3
wYEpx|2261|reveal|N2k3r/pp3ppp/3b1n2/3Pnb2/1P3B2/P1N5/2p2PPP/2R1KB1R w K -|c3b5 e5f3 g2f3 d6f4 c1c2 f5c2
4QxYy|2262|pin|7r/3k4/pp1p2pr/2pP1p2/P1P1Pp2/1P3P1b/2B4R/2N3RK w - -|e4f5 h3f1 g1f1 h6h2
ZYh7Q|2262|mates|2r1k3/pR3pp1/2p1pr2/4N2p/P7/7P/5bP1/3R3K b - -|c8d8 b7e7 e8f8 d1d8 f8e7 e5c6
kYQzv|2262|fork|r2q1rk1/3nbppp/4pn2/1Q4B1/P2N4/4P2P/1P3PP1/R4RK1 b - -|d8a5 d4c6 a5b5 c6e7 g8h8 a4b5
jGqSJ|2263|fork|k4r1q/pp6/4p3/2Q2np1/3P1N2/1P3KP1/P4P2/2R5 w - -|f4g6 f5h4 f3e2 h4g6
XyQri|2264|queen|1r6/1r3p1R/5Qp1/3p2P1/p3pPk1/P2pP3/1P4P1/1K6 w - -|h7f7 d3d2 f6e6 g4g3 f7b7 d2d1q
aRDX6|2264|plan|8/pp2k3/7p/2pp2pP/2P3P1/P2K1P2/1P6/8 b - -|e7d6 c4d5 d6d5 f3f4 g5f4 g4g5 h6g5 h5h6
sPn6j|2264|trade|r4rk1/pp2bppp/2n5/qR1p4/N2PnB2/6PP/P3BP2/3Q2KR b - -|e4c3 b5a5 c3d1 a5d5 d1f2 g1f2
2IBkk|2266|fork|8/3k1pp1/1qp1p2p/p2pP3/Pn1P1P2/1PQ4P/6P1/2R2K2 w - -|f1e2 b4a2 c3e3 a2c1 e3c1 b6d4
VXpGZ|2266|queen|8/1pR5/3k2p1/6P1/1r4B1/4p1K1/8/8 w - -|c7g7 b4g4 g3g4 e3e2 g7g6 d6d5 g6b6 e2e1q
huw5R|2266|mates|R7/1Q1n1pk1/3p2Np/2p1p3/2B1P1b1/2PP4/3q1P2/5K2 w - -|b7c8 g4h3 f1g1 d2g5 g1h2 g5g2
HjjJg|2267|plan|r5r1/pp3k2/2b1p2p/2PqPn2/5Q2/1N3N2/P4PPP/R1R3K1 w - -|b3d4 g8g2 g1g2 d5d4 f4d4 f5d4
QkD8a|2269|pin|2kr4/p1q3p1/1p3pp1/3r4/1Pp2NQ1/7P/P1P3P1/6RK b - -|d5f5 f4g6 c7d7 g4f5 d7f5 g6e7 c8c7 e7f5
5ZWQN|2270|trade|8/8/4kp2/2p1p2p/1Np4P/2K5/5PP1/8 w - -|c3c4 c5b4 c4b3 e6f5
7mJ7b|2270|fork|r3r1k1/5pp1/p1p2n1p/1p3N2/1P6/P6P/3R1PP1/3R2K1 b - -|a8c8 f5d6 f6e4 d6e8 e4d2 e8d6 c8a8 d1d2
KChTG|2271|mates|3q1rk1/pp3p1p/1b2p1p1/3pQ3/2rN1P2/2B5/PP4PP/5R1K b - -|d8c7 e5g7 g8g7 d4f5 g7g8 f5h6
SukxV|2271|pin|1r3rk1/5pbp/bpNq2p1/p2B4/5P2/1Q2B3/PP1K2PP/R6R w - -|c6b8 a5a4 b3c2 d6d5
1naXG|2272|trade|rn1qk2r/pp1bb1pp/4pn2/1Bp1P1B1/8/2N5/PP3PPP/R2QK1NR b KQkq -|d7b5 e5f6 d8d1 a1d1 g7f6 c3b5 f6g5 b5c7
MQYUy|2272|mates|r7/5ppp/1r3k2/6P1/1P2RP1P/2PN1K2/p3P3/n7 b - -|f6g6 f4f5 g6f5 e4e5 f5g6 d3f4
bCdoG|2273|pin|r1b2r1k/1pp3b1/3n3p/2q3p1/p2NP3/2BBQ1N1/PP4PP/4R2K b - -|d6f7 d4f5 c5e3 c3g7 h8h7 e1e3
i4rws|2273|reveal|r4rk1/pp1b1ppp/2nbpn2/4q3/3N1P2/P1N1P3/BP4PP/R1BQR1K1 b - -|e5c5 d4b3 c5b6 d1d6
X5Qw6|2274|mates|2r3rk/pp2n1pp/3bPp2/3p1P2/3q2RN/1P1N3Q/P6P/6RK b - -|d4c3 h4g6 e7g6 h3h7 h8h7 f5g6 h7h8 g4h4
fra62|2274|trade|5rnk/6b1/7p/p1r2pq1/1p3N2/5p1B/PP1Q1R1K/6R1 b - -|c5c2 g1g5 c2d2 f4g6
MyPcn|2277|fork|r4rk1/ppp3p1/3pb2p/1P6/P1P3qb/3Q2N1/1B4PP/3RR1K1 b - -|e6c4 e1e4 c4d3 e4g4 h4f6 b2f6 f8f6 d1d3
VArHR|2277|plan|1R3bk1/p6p/q3p1p1/4Q1P1/2r5/5P2/P1p4P/K3R3 w - -|e1c1 c4c8 b8c8 a6c8 a1b2 f8g7
Pfj1f|2278|lure|r4rk1/1p3pp1/p1pp1n1p/2b1p3/2B1Pn2/P1PP2Nq/1P3P1N/R1BQR1K1 w - -|c1f4 c5f2 g1f2 h3h2 f2f3 e5f4
kPIaL|2279|fork|5rk1/1Q4p1/p1pp3p/8/P4q2/1P6/2PnB1PP/R6K w - -|b7c6 f4e5 a1g1 e5e2
P4PfO|2280|trade|2r2qk1/pp2prb1/4b1Bp/3pB3/8/2P5/PPQN4/2K3R1 b - -|g7e5 g6f7 g8h8 f7e6
7JnM9|2283|mates|1r3rk1/3n1ppp/4pn2/p7/1b2N3/1P3N2/PB1PPP1P/2KR2R1 b - -|f6e4 g1g7 g8h8 g7g8 h8g8 d1g1 e4g5 g1g5
YgSgK|2283|queen|4r2k/1R4bp/p1p5/3p3Q/5n2/1PP4P/1P2p1P1/4K3 w - -|h5f3 g7h6 g2g3 f4g2 f3g2 h6d2 e1d2 e2e1q
hmxZ8|2283|pin|8/8/3K1k1p/5p1P/6n1/6P1/8/2B5 b - -|g4e5 c1b2 f6g5 d6e5
1pBa9|2284|fork|5r2/2q1r2k/p5p1/2P1pn1p/PP3P1P/8/1Q4B1/4RR1K w - -|e1e5 f5g3 h1g1 g3f1
nGkDm|2284|skewer|2r1k2r/pp1b1ppp/1q2p3/3pP3/1b3P2/3BnN1P/P2BQ1P1/RN2K2R w KQk -|d2b4 c8c1 e1d2 c1h1
EhalU|2285|mates|3rr2k/p1p2p2/1b1q1N1R/2n5/2B2P2/1P4P1/PBPP4/2K5 b - -|h8g7 h6h7 g7g6 c4f7 g6f5 h7h5
ErnUw|2287|pin|3r2k1/1p3qb1/pQ2R1pp/5p2/8/P1P2N1P/1P3PP1/3rR1K1 w - -|e6e8 f7e8 b6b3 e8f7 e1d1 f7b3
9FUax|2288|reveal|1r3rk1/2qbppbp/p2p1np1/n7/4P3/1NN1BP2/PPPQB1PP/1K1R3R w - -|b3a5 f6e4 f3e4 g7c3
lTFFE|2289|plan|8/7p/6p1/p2pk3/P7/3KP1P1/7P/8 w - -|h2h3 g6g5 g3g4 h7h6 d3e2 e5e4
aacCM|2290|mates|8/5pkp/6p1/2PQN3/1P2nP2/4K1P1/7P/4q3 w - -|e3d4 e1c3 d4e4 f7f5
Y72Xk|2293|free|8/4n3/8/p1p1PpK1/3k2pP/1P1N2P1/8/8 w - -|g5f6 d4d3 f6e7 f5f4 g3f4 g4g3
jLtDs|2294|mates|r2q4/1bpp1kpQ/p1n2bnN/1p6/8/4r3/PPP2PPP/RNB3K1 b - -|f7f8 h7g8 f8e7 h6f5
C5eV2|2295|mates|3r4/pbp2p2/1pn5/3p4/3P4/RkP5/1P1K4/4R3 b - -|b3b2 a3a1 b2b3 e1b1 b3c4 a1a4 c6b4 a4b4
JzLGd|2299|reveal|r1b1r1k1/2q1bppp/2p2n2/p2ppPB1/N3P3/1P1B3P/P1P1Q1P1/R4R1K w - -|a4c3 f6e4 d3e4 e7g5`.trim();
export const puzzles = rows.split('\n').map((row) => { const [id, rating, kind, fen, moves] = row.split('|'); return { id, rating: +rating, kind, fen, moves: moves.split(' ') }; });
