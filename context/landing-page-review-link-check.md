# Landing page destination checks

On December 3, 2026, the public checks used read-only requests without account sign-in.

| Destination | Result |
| --- | --- |
| [Android build folder](https://drive.google.com/drive/folders/1mlBSODqiGVck9tzz4bkKqnP7wGJxPH1Y?usp=sharing) | HTTP 200. |
| [Student feedback](https://forms.gle/sfaHHR5cVzp5dgtx9) and [expert review](https://forms.gle/ZkNBuTKJkmGJHpCz5) | Both shortcuts redirected to their Google Forms responder pages with HTTP 200. |
| [Host requests](https://docs.google.com/forms/d/e/1FAIpQLSd8xFWsu_6Z2zAMS-QAFnit0sVLN-Ut_nLKg1BivljfDuYQcA/viewform) | The direct responder page returned HTTP 200. |
| [Kamiyon Studio](https://kamiyonstudio.com/) | The original www address redirected to the studio site with HTTP 200. The site lists the Facebook, YouTube, and X links. YouTube returned HTTP 200. Facebook returned HTTP 400 and the signed-out X request could not be verified directly. |
| [Cryptita Plays](https://www.cryptitaplays.org/) | The .org site and [official social directory](https://linktr.ee/cryptitaplays) returned HTTP 200 and link to the retained Facebook and X accounts. Facebook returned HTTP 400 and the signed-out X request could not be verified directly. The .com site and its learning fragment responded inconsistently, and the learning section could not be confirmed. |
| [Web3 Young Learners Encyclopedia](https://www.bitgetapps.com/general-landing-static/client/img/blockchain4youth/web3.pdf) | The public PDF from co-publisher Bitget returned HTTP 206 with the PDF content type on a range request. No separate public destination for the pictured *Code Like a Cook* was confirmed. |
| [Pilot deck viewer](https://canva.link/g2z998jenakim4q) | Repeated signed-out requests timed out. The homepage gives hosts a pilot summary and links to the request form. |

The checks did not download or install the Android build or submit any form responses.
