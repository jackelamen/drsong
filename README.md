# 연세와이즈정신건강의학과 website

Static one-page site for 연세와이즈정신건강의학과 (송정은 원장), 선릉역 9번 출구 리치타워 5층.
No build step: plain HTML, CSS and JS. Works on GitHub Pages, Netlify, Vercel or any static host.

## Structure

The layout follows the clinic's chosen reference site (연세마음똑똑): a white header, a full-width
interior photo on the home page, short home sections that link to sub-pages, and floating buttons.

```
index.html     home: hero, 의료진 안내, 진료 시간, 오시는 길, 병원 둘러보기
doctor.html    의료진 소개: profile, 약력, 학회 및 대외 활동, 주요 논문
clinic.html    병원 둘러보기: photo slider
info.html      진료안내: 오시는 길 (map, address, transit) and 진료시간
assets/css/style.css   all styles; colour tokens at the top (:root)
assets/js/main.js      photo slider, back-to-top button
assets/img/            logos, doctor photo, clinic photos
```

"건강정보" in the menu links to the clinic's Naver blog (blog.naver.com/yonseiwise).
The header, footer and floating buttons are repeated in all four HTML files: change them in every file.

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

- **Hours**: update the 진료 시간 list in `index.html`, the cards in `info.html`, and the footer line in all four files.
  The site shows the regular schedule only. It does not compute "open now" because the clinic
  sometimes closes on short notice.
- **Add tour photos**: resize to about 1600px on the long side, save to `assets/img/clinic/`, and copy a
  `<figure class="slide">` inside `.slider-track` in `clinic.html`. The slider dots are created automatically.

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
