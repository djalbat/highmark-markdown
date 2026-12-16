"use strict";

const bnf = `

    document       ::=  ( ruleSet | declaration | verbatim | error )+ ;


    
    ruleSet..      ::=  selectorsList "{" ( ruleSet | declaration | verbatim | nonsense )* "}" ;
    

    
    declaration    ::=  name ":" values ";" ;
    

    
    verbatim.      ::=  [backticks] ( content... [backticks] ) ;



    selectorsList  ::=  selectors ( "," selectors )* ;

    selectors      ::=  selector+ ;

    selector       ::=  ruleName ( <NO_WHITESPACE>class )* ( <NO_WHITESPACE>pseudoClass )* 
    
                     |  class+ ( <NO_WHITESPACE>pseudoClass )*

                     |  pseudoClass+

                     ;


    
    ruleName.      ::=  [rule-name] ;
    
    class.         ::=  "."<NO_WHITESPACE>identifier ;
    
    pseudoClass.   ::=  ":"<NO_WHITESPACE>identifier ;
    
    values         ::=  value ( "," value )*
    
                     |  value+ 
                     
                     ;
               
    name.          ::=  identifier ;
    
    value.         ::=  identifier ( <NO_WHITESPACE>"(" arguments ")" )?
    
                     |  amount
    
                     |  string 
                              
                     |  colour
                              
                     ;
                     

    arguments      ::=  argument ( "," argument )* ;

    argument       ::=  identifier | amount | string | colour ;

    identifier     ::=  ( [rule-name] | [name] ) ( <NO_WHITESPACE>"-"<NO_WHITESPACE>( [rule-name] | [name] ) )* ;
    
    amount         ::=  [number] ( <NO_WHITESPACE>[unit] )? ;

    string         ::=  [string-literal] ; 

    colour         ::=  [colour] ;

    content        ::=  stuff+ ;


    stuff.         ::=  [string-literal] | [escaped] | [rule-name] | [number] | [colour] | [unit] | [name] | [special] | [unassigned] | [bracket] ;

    nonsense.      ::=  [string-literal] | [escaped] | [rule-name] | [number] | [colour] | [unit] | [name] | [special] | [unassigned] ;

    
    error.         ::=  . ;

`;

export default bnf;
