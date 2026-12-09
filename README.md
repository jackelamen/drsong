# 연세와이즈정신건강의학과 website

Static one-page site for 연세와이즈정신건강의학과 (송정은 원장), 선릉역 9번 출구 리치타워 5층.
No build step: plain HTML, CSS and JS. Works on GitHub Pages, Netlify, Vercel or any static host.

## Structure

The layout follows the clinic's chosen reference site (연세마음똑똑): a white header, a full-width
interior photo on the home page, short home sections that link to sub-pages, and floating buttons.

```
index.html      home: hero (clinic name + 예약하기), 의료진 (full profile, 약력, 학회, 주요 논문),
                진료과목, 진료 시간, 오시는 길, 둘러보기, 주차안내
subjects.html   진료과목 (성인정신과, 소아청소년정신과) and 검사프로그램, text from Dr. Song
hours.html      진료시간
clinic.html     둘러보기: photo slider incl. 뇌파실 and 놀이치료실 (no captions)
location.html   오시는 길
parking.html    주차안내 (text from the parking notice at the reception desk)
assets/css/style.css   all styles; colour tokens at the top (:root)
assets/js/main.js      photo slider, back-to-top button
```

Menu order set by Dr. Song: 의료진 / 진료과목 / 진료시간 / 둘러보기 / 오시는 길 / 주차안내.
"의료진" links to the doctor section on the home page (index.html#doctor).
The hero 예약하기 button opens the clinic's Naver booking page.
The floating "blog" button and the footer link to the clinic's Naver blog (blog.naver.com/yonseiwise).
The header, footer and floating buttons are repeated in every HTML file: change them in every file.

## Design notes

- Colours come from the clinic brochures (sky blue `#daebff`, indigo `#3e56aa`) plus warm oak/cream
  tones from the interior photos. The seal uses the official Yonsei navy `#003777`.
- Logo: Yonsei seal (official vector) plus "연세와이즈정신건강의학과" in Pretendard SemiBold,
  letter-spacing -0.04em, gray `#939499`, sized and spaced to match the brochure footer logo.
  The text is converted to outlines, so the SVGs need no font files.
- All page text uses Pretendard (jsDelivr CDN).
- The gallery reception photo (`reception-light.jpg`) was perspective-corrected: the original had about a 1.5° slope
  along the desk and floor.


## Common edits

- **Hours**: update the 진료 시간 list in `index.html`, the cards in `hours.html`, and the footer line in every file.
  The site shows the regular schedule only. It does not compute "open now" because the clinic
  sometimes closes on short notice.
- **Add tour photos**: resize to about 1600px on the long side, save to `assets/img/clinic/`, and copy a
  `<figure class="slide">` inside `.slider-track` in `clinic.html` (no caption). The slider dots are created automatically.

## Content policy

Page text is limited to what the clinic supplied: name, address, hours, the doctor's titles, career,
society roles and publications. Do not add claims about treatments, results or specialties without
the doctor's approval (의료법 제56조, medical advertising rules).

## To do

- Phone number / reservation link (not yet provided)
- Confirm the map pin (see Location below)

## Location

The map is a Google Maps embed searching for `서울특별시 강남구 테헤란로 403 리치타워`.
If the pin lands on the wrong building, right-click the building in Google Maps, copy the
coordinates, and replace the `q=` value in the iframe `src` with `37.xxxx,127.xxxx`.
