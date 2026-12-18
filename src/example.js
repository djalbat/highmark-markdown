"use strict";

import "juxtapose";

import withStyle from "easy-with-style";  ///

import { Body } from "easy";
import { stixTwoFontStyle, inconsolataFontStyle, MarkdownStyleElement, DefaultMarkdownStyleElement } from "./index";  ///

import View from "./example/view";

import { CSS_SELECTORS_STRING } from "./example/constants";

const { renderStyle, renderStyles } = withStyle;

const cssSelectorsString = CSS_SELECTORS_STRING;

DefaultMarkdownStyleElement.fromCSSSelectorsString(cssSelectorsString);

const markdownStyleElement = MarkdownStyleElement.fromCSSSelectorsString(cssSelectorsString);

renderStyles();

renderStyle(stixTwoFontStyle);

renderStyle(inconsolataFontStyle);

const body = new Body();

body.mount(

  <View markdownStyleElement={markdownStyleElement} />

);
