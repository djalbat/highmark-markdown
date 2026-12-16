"use strict";

import MarkdownStyleNode from "../../node/markdownStyle";

export default class ValuesMarkdownStyleNode extends MarkdownStyleNode {
  isCommaSeparated() {
    let commaSeparated = false;

    this.fromSecondChildNode((secondChildNode) => {
      const secondChildNodeTerminalNode = secondChildNode.isTerminalNode();

      if (secondChildNodeTerminalNode) {
        commaSeparated = true;
      }
    });

    return commaSeparated;
  }

  static fromRuleNameChildNodesPrecedenceAndOpacity(ruleName, childNodes, precedence, opacity) { return MarkdownStyleNode.fromRuleNameChildNodesPrecedenceAndOpacity(ValuesMarkdownStyleNode, ruleName, childNodes, precedence, opacity); }
}
