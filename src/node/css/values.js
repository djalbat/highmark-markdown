"use strict";

import CSSNode from "../../node/css";

import { COMMA, EMPTY_STRING } from "../../constants";

export default class ValuesCSSNode extends CSSNode {
  isCommaSeparated() {
    const markdownStyleNode = this.getMarkdownStyleNode(),
          commaSeparated = markdownStyleNode.isCommaSeparated();

    return commaSeparated;
  }

  asCSS(context) {
    const commaSeparated = this.isCommaSeparated(),
          separator = commaSeparated ?
                        COMMA :
                          EMPTY_STRING;

    const css = this.reduceChildNode((css, childNode) => {
      const childNodeCSS = childNode.asCSS(context);

      css = (css !== null)?
             `${css}${separator} ${childNodeCSS}` :
               childNodeCSS; ///

      return css;
    }, null);

    return css;
  }

  static fromNothing() { return CSSNode.fromNothing(ValuesCSSNode); }

  static fromOuterNode(outerNode) { return CSSNode.fromOuterNode(ValuesCSSNode, outerNode); }
}
