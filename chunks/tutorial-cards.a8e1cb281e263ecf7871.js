"use strict";
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["tutorial-cards"],{

/***/ "./src/components/cards/cards.jsx":
/*!****************************************!*\
  !*** ./src/components/cards/cards.jsx ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ImageStep: () => (/* binding */ ImageStep),
/* harmony export */   VideoStep: () => (/* binding */ VideoStep),
/* harmony export */   "default": () => (/* binding */ Cards)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_13__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var react_draggable__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-draggable */ "./node_modules/react-draggable/dist/react-draggable.js");
/* harmony import */ var react_draggable__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_draggable__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _card_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./card.css */ "./src/components/cards/card.css");
/* harmony import */ var _icon_shrink_svg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./icon--shrink.svg */ "./src/components/cards/icon--shrink.svg");
/* harmony import */ var _icon_expand_svg__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./icon--expand.svg */ "./src/components/cards/icon--expand.svg");
/* harmony import */ var _icon_next_svg__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./icon--next.svg */ "./src/components/cards/icon--next.svg");
/* harmony import */ var _icon_prev_svg__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./icon--prev.svg */ "./src/components/cards/icon--prev.svg");
/* harmony import */ var _lib_assets_icon_tutorials_svg__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../lib/assets/icon--tutorials.svg */ "./src/lib/assets/icon--tutorials.svg");
/* harmony import */ var _icon_close_svg__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./icon--close.svg */ "./src/components/cards/icon--close.svg");
/* harmony import */ var _lib_libraries_decks_translate_video_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../lib/libraries/decks/translate-video.js */ "./src/lib/libraries/decks/translate-video.js");
/* harmony import */ var _lib_libraries_decks_translate_image_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../lib/libraries/decks/translate-image.js */ "./src/lib/libraries/decks/translate-image.js");
const _excluded = ["activeDeckId", "content", "dragging", "isRtl", "locale", "onActivateDeckFactory", "onCloseCards", "onShrinkExpandCards", "onDrag", "onStartDrag", "onEndDrag", "onShowAll", "onNextStep", "onPrevStep", "showVideos", "step", "expanded"];
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var s = Object.getOwnPropertySymbols(e); for (r = 0; r < s.length; r++) o = s[r], t.includes(o) || {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (e.includes(n)) continue; t[n] = r[n]; } return t; }














const CardHeader = _ref => {
  let {
    onCloseCards,
    onShrinkExpandCards,
    onShowAll,
    totalSteps,
    step,
    expanded
  } = _ref;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: expanded ? _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].headerButtons : classnames__WEBPACK_IMPORTED_MODULE_1___default()(_card_css__WEBPACK_IMPORTED_MODULE_4__["default"].headerButtons, _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].headerButtonsHidden)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].allButton,
    onClick: onShowAll
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    className: _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].helpIcon,
    src: _lib_assets_icon_tutorials_svg__WEBPACK_IMPORTED_MODULE_9__
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    defaultMessage: "Tutorials",
    id: "gui.cards.all-tutorials"
  })), totalSteps > 1 ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].stepsList
  }, Array(totalSteps).fill(0).map((_, i) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: i === step ? _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].activeStepPip : _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].inactiveStepPip,
    key: "pip-step-".concat(i)
  }))) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].headerButtonsRight
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].shrinkExpandButton,
    onClick: onShrinkExpandCards
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    draggable: false,
    src: expanded ? _icon_shrink_svg__WEBPACK_IMPORTED_MODULE_5__ : _icon_expand_svg__WEBPACK_IMPORTED_MODULE_6__
  }), expanded ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    defaultMessage: "Shrink",
    id: "gui.cards.shrink"
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    defaultMessage: "Expand",
    id: "gui.cards.expand"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].removeButton,
    onClick: onCloseCards
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    className: _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].closeIcon,
    src: _icon_close_svg__WEBPACK_IMPORTED_MODULE_10__
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    defaultMessage: "Close",
    id: "gui.cards.close"
  }))));
};
class VideoStep extends react__WEBPACK_IMPORTED_MODULE_0__.Component {
  componentDidMount() {
    const script = document.createElement('script');
    script.src = "https://fast.wistia.com/embed/medias/".concat(this.props.video, ".jsonp");
    script.async = true;
    script.setAttribute('id', 'wistia-video-content');
    document.body.appendChild(script);
    const script2 = document.createElement('script');
    script2.src = 'https://fast.wistia.com/assets/external/E-v1.js';
    script2.async = true;
    script2.setAttribute('id', 'wistia-video-api');
    document.body.appendChild(script2);
  }

  // We use the Wistia API here to update or pause the video dynamically:
  // https://wistia.com/support/developers/player-api
  componentDidUpdate(prevProps) {
    // Ensure the wistia API is loaded and available
    if (!(window.Wistia && window.Wistia.api)) return;

    // Get a handle on the currently loaded video
    const video = window.Wistia.api(prevProps.video);

    // Reset the video source if a new video has been chosen from the library
    if (prevProps.video !== this.props.video) {
      video.replaceWith(this.props.video);
    }

    // Pause the video if the modal is being shrunken
    if (!this.props.expanded) {
      video.pause();
    }
  }
  componentWillUnmount() {
    const script = document.getElementById('wistia-video-content');
    script.parentNode.removeChild(script);
    const script2 = document.getElementById('wistia-video-api');
    script2.parentNode.removeChild(script2);
  }
  render() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
      className: _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].stepVideo
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
      className: "wistia_embed wistia_async_".concat(this.props.video),
      id: "video-div",
      style: {
        height: "257px",
        width: "466px"
      }
    }, "\xA0"));
  }
}
VideoStep.propTypes = {
  expanded: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().bool).isRequired,
  video: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().string).isRequired
};
const ImageStep = _ref2 => {
  let {
    title,
    image
  } = _ref2;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].stepTitle
  }, title), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].stepImageContainer
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    className: _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].stepImage,
    draggable: false,
    key: image /* Use src as key to prevent hanging around on slow connections */,
    src: image
  })));
};
ImageStep.propTypes = {
  image: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().string).isRequired,
  title: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().node).isRequired
};
const NextPrevButtons = _ref3 => {
  let {
    isRtl,
    onNextStep,
    onPrevStep,
    expanded
  } = _ref3;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, onNextStep ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: expanded ? isRtl ? _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].leftCard : _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].rightCard : _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].hidden
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: expanded ? isRtl ? _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].leftButton : _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].rightButton : _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].hidden,
    onClick: onNextStep
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    draggable: false,
    src: isRtl ? _icon_prev_svg__WEBPACK_IMPORTED_MODULE_8__ : _icon_next_svg__WEBPACK_IMPORTED_MODULE_7__
  }))) : null, onPrevStep ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: expanded ? isRtl ? _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].rightCard : _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].leftCard : _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].hidden
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: expanded ? isRtl ? _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].rightButton : _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].leftButton : _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].hidden,
    onClick: onPrevStep
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    draggable: false,
    src: isRtl ? _icon_next_svg__WEBPACK_IMPORTED_MODULE_7__ : _icon_prev_svg__WEBPACK_IMPORTED_MODULE_8__
  }))) : null);
};
NextPrevButtons.propTypes = {
  expanded: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().bool).isRequired,
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().bool),
  onNextStep: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().func),
  onPrevStep: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().func)
};
CardHeader.propTypes = {
  expanded: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().bool).isRequired,
  onCloseCards: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().func).isRequired,
  onShowAll: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().func).isRequired,
  onShrinkExpandCards: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().func).isRequired,
  step: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().number),
  totalSteps: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().number)
};
const PreviewsStep = _ref4 => {
  let {
    deckIds,
    content,
    onActivateDeckFactory,
    onShowAll
  } = _ref4;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].stepTitle
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    defaultMessage: "More things to try!",
    id: "gui.cards.more-things-to-try"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].decks
  }, deckIds.slice(0, 2).map(id => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].deck,
    key: "deck-preview-".concat(id),
    onClick: onActivateDeckFactory(id)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    className: _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].deckImage,
    draggable: false,
    src: content[id].img
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].deckName
  }, content[id].name)))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].seeAll
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].seeAllButton,
    onClick: onShowAll
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    defaultMessage: "See more",
    id: "gui.cards.see-more"
  }))));
};
PreviewsStep.propTypes = {
  content: prop_types__WEBPACK_IMPORTED_MODULE_13___default().shape({
    id: prop_types__WEBPACK_IMPORTED_MODULE_13___default().shape({
      name: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().node).isRequired,
      img: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().string).isRequired,
      steps: prop_types__WEBPACK_IMPORTED_MODULE_13___default().arrayOf(prop_types__WEBPACK_IMPORTED_MODULE_13___default().shape({
        title: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().node),
        image: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().string),
        video: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().string),
        deckIds: prop_types__WEBPACK_IMPORTED_MODULE_13___default().arrayOf((prop_types__WEBPACK_IMPORTED_MODULE_13___default().string))
      }))
    })
  }).isRequired,
  deckIds: prop_types__WEBPACK_IMPORTED_MODULE_13___default().arrayOf((prop_types__WEBPACK_IMPORTED_MODULE_13___default().string)).isRequired,
  onActivateDeckFactory: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().func).isRequired,
  onShowAll: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().func).isRequired
};
const Cards = props => {
  const {
      activeDeckId,
      content,
      dragging,
      isRtl,
      locale,
      onActivateDeckFactory,
      onCloseCards,
      onShrinkExpandCards,
      onDrag,
      onStartDrag,
      onEndDrag,
      onShowAll,
      onNextStep,
      onPrevStep,
      showVideos,
      step,
      expanded
    } = props,
    posProps = _objectWithoutProperties(props, _excluded);
  let {
    x,
    y
  } = posProps;
  if (activeDeckId === null) return;

  // Tutorial cards need to calculate their own dragging bounds
  // to allow for dragging the cards off the left, right and bottom
  // edges of the workspace.
  const cardHorizontalDragOffset = 400; // ~80% of card width
  const cardVerticalDragOffset = expanded ? 257 : 0; // ~80% of card height, if expanded
  const menuBarHeight = 48; // TODO: get pre-calculated from elsewhere?
  const wideCardWidth = 500;
  if (x === 0 && y === 0) {
    // initialize positions
    x = isRtl ? -190 - wideCardWidth - cardHorizontalDragOffset : 292;
    x += cardHorizontalDragOffset;
    // The tallest cards are about 320px high, and the default position is pinned
    // to near the bottom of the blocks palette to allow room to work above.
    const tallCardHeight = 320;
    const bottomMargin = 60; // To avoid overlapping the backpack region
    y = window.innerHeight - tallCardHeight - bottomMargin - menuBarHeight;
  }
  const steps = content[activeDeckId].steps;
  return (
    /*#__PURE__*/
    // Custom overlay to act as the bounding parent for the draggable, using values from above
    react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
      className: _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].cardContainerOverlay,
      style: {
        width: "".concat(window.innerWidth + 2 * cardHorizontalDragOffset, "px"),
        height: "".concat(window.innerHeight - menuBarHeight + cardVerticalDragOffset, "px"),
        top: "".concat(menuBarHeight, "px"),
        left: "".concat(-cardHorizontalDragOffset, "px")
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement((react_draggable__WEBPACK_IMPORTED_MODULE_3___default()), {
      bounds: "parent",
      cancel: "#video-div" // disable dragging on video div
      ,
      position: {
        x: x,
        y: y
      },
      onDrag: onDrag,
      onStart: onStartDrag,
      onStop: onEndDrag
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
      className: _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].cardContainer
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
      className: _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].card
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(CardHeader, {
      expanded: expanded,
      step: step,
      totalSteps: steps.length,
      onCloseCards: onCloseCards,
      onShowAll: onShowAll,
      onShrinkExpandCards: onShrinkExpandCards
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
      className: expanded ? _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].stepBody : _card_css__WEBPACK_IMPORTED_MODULE_4__["default"].hidden
    }, steps[step].deckIds ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(PreviewsStep, {
      content: content,
      deckIds: steps[step].deckIds,
      onActivateDeckFactory: onActivateDeckFactory,
      onShowAll: onShowAll
    }) : steps[step].video ? showVideos ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(VideoStep, {
      dragging: dragging,
      expanded: expanded,
      video: (0,_lib_libraries_decks_translate_video_js__WEBPACK_IMPORTED_MODULE_11__.translateVideo)(steps[step].video, locale)
    }) :
    /*#__PURE__*/
    // Else show the deck image and title
    react__WEBPACK_IMPORTED_MODULE_0__.createElement(ImageStep, {
      image: content[activeDeckId].img,
      title: content[activeDeckId].name
    }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(ImageStep, {
      image: (0,_lib_libraries_decks_translate_image_js__WEBPACK_IMPORTED_MODULE_12__.translateImage)(steps[step].image, locale),
      title: steps[step].title
    }), steps[step].trackingPixel && steps[step].trackingPixel), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(NextPrevButtons, {
      expanded: expanded,
      isRtl: isRtl,
      onNextStep: step < steps.length - 1 ? onNextStep : null,
      onPrevStep: step > 0 ? onPrevStep : null
    })))))
  );
};
Cards.propTypes = {
  activeDeckId: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().string).isRequired,
  content: prop_types__WEBPACK_IMPORTED_MODULE_13___default().shape({
    id: prop_types__WEBPACK_IMPORTED_MODULE_13___default().shape({
      name: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().node).isRequired,
      img: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().string).isRequired,
      steps: prop_types__WEBPACK_IMPORTED_MODULE_13___default().arrayOf(prop_types__WEBPACK_IMPORTED_MODULE_13___default().shape({
        title: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().node),
        image: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().string),
        video: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().string),
        deckIds: prop_types__WEBPACK_IMPORTED_MODULE_13___default().arrayOf((prop_types__WEBPACK_IMPORTED_MODULE_13___default().string))
      }))
    })
  }),
  dragging: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().bool).isRequired,
  expanded: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().bool).isRequired,
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().bool).isRequired,
  locale: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().string).isRequired,
  onActivateDeckFactory: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().func).isRequired,
  onCloseCards: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().func).isRequired,
  onDrag: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().func),
  onEndDrag: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().func),
  onNextStep: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().func).isRequired,
  onPrevStep: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().func).isRequired,
  onShowAll: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().func),
  onShrinkExpandCards: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().func).isRequired,
  onStartDrag: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().func),
  showVideos: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().bool),
  step: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().number).isRequired,
  x: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().number),
  y: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().number)
};
Cards.defaultProps = {
  showVideos: true
};


/***/ }),

/***/ "./src/containers/cards.jsx":
/*!**********************************!*\
  !*** ./src/containers/cards.jsx ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _reducers_cards__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../reducers/cards */ "./src/reducers/cards.js");
/* harmony import */ var _reducers_modals__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../reducers/modals */ "./src/reducers/modals.js");
/* harmony import */ var _components_cards_cards_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../components/cards/cards.jsx */ "./src/components/cards/cards.jsx");
/* harmony import */ var _lib_libraries_decks_index_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../lib/libraries/decks/index.jsx */ "./src/lib/libraries/decks/index.jsx");
/* harmony import */ var _lib_libraries_decks_translate_image_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../lib/libraries/decks/translate-image.js */ "./src/lib/libraries/decks/translate-image.js");
/* harmony import */ var _lib_isScratchDesktop__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../lib/isScratchDesktop */ "./src/lib/isScratchDesktop.js");









class Cards extends react__WEBPACK_IMPORTED_MODULE_1__.Component {
  componentDidMount() {
    if (this.props.locale !== 'en') {
      (0,_lib_libraries_decks_translate_image_js__WEBPACK_IMPORTED_MODULE_6__.loadImageData)(this.props.locale);
    }
  }
  componentDidUpdate(prevProps) {
    if (this.props.locale !== prevProps.locale) {
      (0,_lib_libraries_decks_translate_image_js__WEBPACK_IMPORTED_MODULE_6__.loadImageData)(this.props.locale);
    }
  }
  render() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_cards_cards_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], this.props);
  }
}
Cards.propTypes = {
  locale: (prop_types__WEBPACK_IMPORTED_MODULE_8___default().string).isRequired
};
const mapStateToProps = state => ({
  visible: state.scratchGui.cards.visible,
  content: state.scratchGui.cards.content || _lib_libraries_decks_index_jsx__WEBPACK_IMPORTED_MODULE_5__["default"],
  activeDeckId: state.scratchGui.cards.activeDeckId,
  step: state.scratchGui.cards.step,
  expanded: state.scratchGui.cards.expanded,
  x: state.scratchGui.cards.x,
  y: state.scratchGui.cards.y,
  isRtl: state.locales.isRtl,
  locale: state.locales.locale,
  dragging: state.scratchGui.cards.dragging,
  showVideos: (0,_lib_isScratchDesktop__WEBPACK_IMPORTED_MODULE_7__.notScratchDesktop)()
});
const mapDispatchToProps = dispatch => ({
  onActivateDeckFactory: id => () => dispatch((0,_reducers_cards__WEBPACK_IMPORTED_MODULE_2__.activateDeck)(id)),
  onShowAll: () => {
    dispatch((0,_reducers_modals__WEBPACK_IMPORTED_MODULE_3__.openTipsLibrary)());
    dispatch((0,_reducers_cards__WEBPACK_IMPORTED_MODULE_2__.closeCards)());
  },
  onCloseCards: () => dispatch((0,_reducers_cards__WEBPACK_IMPORTED_MODULE_2__.closeCards)()),
  onShrinkExpandCards: () => dispatch((0,_reducers_cards__WEBPACK_IMPORTED_MODULE_2__.shrinkExpandCards)()),
  onNextStep: () => dispatch((0,_reducers_cards__WEBPACK_IMPORTED_MODULE_2__.nextStep)()),
  onPrevStep: () => dispatch((0,_reducers_cards__WEBPACK_IMPORTED_MODULE_2__.prevStep)()),
  onDrag: (e_, data) => dispatch((0,_reducers_cards__WEBPACK_IMPORTED_MODULE_2__.dragCard)(data.x, data.y)),
  onStartDrag: () => dispatch((0,_reducers_cards__WEBPACK_IMPORTED_MODULE_2__.startDrag)()),
  onEndDrag: () => dispatch((0,_reducers_cards__WEBPACK_IMPORTED_MODULE_2__.endDrag)())
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_redux__WEBPACK_IMPORTED_MODULE_0__.connect)(mapStateToProps, mapDispatchToProps)(Cards));

/***/ }),

/***/ "./src/lib/libraries/decks/en-steps.js":
/*!*********************************************!*\
  !*** ./src/lib/libraries/decks/en-steps.js ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   enImages: () => (/* binding */ enImages)
/* harmony export */ });
/* harmony import */ var _steps_intro_1_move_en_gif__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./steps/intro-1-move.en.gif */ "./src/lib/libraries/decks/steps/intro-1-move.en.gif");
/* harmony import */ var _steps_intro_2_say_en_gif__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./steps/intro-2-say.en.gif */ "./src/lib/libraries/decks/steps/intro-2-say.en.gif");
/* harmony import */ var _steps_intro_3_green_flag_en_gif__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./steps/intro-3-green-flag.en.gif */ "./src/lib/libraries/decks/steps/intro-3-green-flag.en.gif");
/* harmony import */ var _steps_speech_add_extension_en_gif__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./steps/speech-add-extension.en.gif */ "./src/lib/libraries/decks/steps/speech-add-extension.en.gif");
/* harmony import */ var _steps_speech_say_something_en_png__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./steps/speech-say-something.en.png */ "./src/lib/libraries/decks/steps/speech-say-something.en.png");
/* harmony import */ var _steps_speech_set_voice_en_png__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./steps/speech-set-voice.en.png */ "./src/lib/libraries/decks/steps/speech-set-voice.en.png");
/* harmony import */ var _steps_speech_move_around_en_png__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./steps/speech-move-around.en.png */ "./src/lib/libraries/decks/steps/speech-move-around.en.png");
/* harmony import */ var _steps_pick_backdrop_LTR_gif__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./steps/pick-backdrop.LTR.gif */ "./src/lib/libraries/decks/steps/pick-backdrop.LTR.gif");
/* harmony import */ var _steps_speech_add_sprite_LTR_gif__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./steps/speech-add-sprite.LTR.gif */ "./src/lib/libraries/decks/steps/speech-add-sprite.LTR.gif");
/* harmony import */ var _steps_speech_song_en_png__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./steps/speech-song.en.png */ "./src/lib/libraries/decks/steps/speech-song.en.png");
/* harmony import */ var _steps_speech_change_color_en_png__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./steps/speech-change-color.en.png */ "./src/lib/libraries/decks/steps/speech-change-color.en.png");
/* harmony import */ var _steps_speech_spin_en_png__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./steps/speech-spin.en.png */ "./src/lib/libraries/decks/steps/speech-spin.en.png");
/* harmony import */ var _steps_speech_grow_shrink_en_png__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./steps/speech-grow-shrink.en.png */ "./src/lib/libraries/decks/steps/speech-grow-shrink.en.png");
/* harmony import */ var _steps_cn_show_character_LTR_gif__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./steps/cn-show-character.LTR.gif */ "./src/lib/libraries/decks/steps/cn-show-character.LTR.gif");
/* harmony import */ var _steps_cn_say_en_png__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./steps/cn-say.en.png */ "./src/lib/libraries/decks/steps/cn-say.en.png");
/* harmony import */ var _steps_cn_glide_en_png__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./steps/cn-glide.en.png */ "./src/lib/libraries/decks/steps/cn-glide.en.png");
/* harmony import */ var _steps_cn_pick_sprite_LTR_gif__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./steps/cn-pick-sprite.LTR.gif */ "./src/lib/libraries/decks/steps/cn-pick-sprite.LTR.gif");
/* harmony import */ var _steps_cn_collect_en_png__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./steps/cn-collect.en.png */ "./src/lib/libraries/decks/steps/cn-collect.en.png");
/* harmony import */ var _steps_add_variable_en_gif__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./steps/add-variable.en.gif */ "./src/lib/libraries/decks/steps/add-variable.en.gif");
/* harmony import */ var _steps_cn_score_en_png__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./steps/cn-score.en.png */ "./src/lib/libraries/decks/steps/cn-score.en.png");
/* harmony import */ var _steps_cn_backdrop_en_png__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ./steps/cn-backdrop.en.png */ "./src/lib/libraries/decks/steps/cn-backdrop.en.png");
/* harmony import */ var _steps_add_sprite_LTR_gif__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./steps/add-sprite.LTR.gif */ "./src/lib/libraries/decks/steps/add-sprite.LTR.gif");
/* harmony import */ var _steps_name_pick_letter_LTR_gif__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./steps/name-pick-letter.LTR.gif */ "./src/lib/libraries/decks/steps/name-pick-letter.LTR.gif");
/* harmony import */ var _steps_name_play_sound_en_png__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./steps/name-play-sound.en.png */ "./src/lib/libraries/decks/steps/name-play-sound.en.png");
/* harmony import */ var _steps_name_pick_letter2_LTR_gif__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ./steps/name-pick-letter2.LTR.gif */ "./src/lib/libraries/decks/steps/name-pick-letter2.LTR.gif");
/* harmony import */ var _steps_name_change_color_en_png__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ./steps/name-change-color.en.png */ "./src/lib/libraries/decks/steps/name-change-color.en.png");
/* harmony import */ var _steps_name_spin_en_png__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ./steps/name-spin.en.png */ "./src/lib/libraries/decks/steps/name-spin.en.png");
/* harmony import */ var _steps_name_grow_en_png__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ./steps/name-grow.en.png */ "./src/lib/libraries/decks/steps/name-grow.en.png");
/* harmony import */ var _steps_music_pick_instrument_LTR_gif__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ./steps/music-pick-instrument.LTR.gif */ "./src/lib/libraries/decks/steps/music-pick-instrument.LTR.gif");
/* harmony import */ var _steps_music_play_sound_en_png__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ./steps/music-play-sound.en.png */ "./src/lib/libraries/decks/steps/music-play-sound.en.png");
/* harmony import */ var _steps_music_make_song_en_png__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ./steps/music-make-song.en.png */ "./src/lib/libraries/decks/steps/music-make-song.en.png");
/* harmony import */ var _steps_music_make_beat_en_png__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ./steps/music-make-beat.en.png */ "./src/lib/libraries/decks/steps/music-make-beat.en.png");
/* harmony import */ var _steps_music_make_beatbox_en_png__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ./steps/music-make-beatbox.en.png */ "./src/lib/libraries/decks/steps/music-make-beatbox.en.png");
/* harmony import */ var _steps_chase_game_add_backdrop_LTR_gif__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ./steps/chase-game-add-backdrop.LTR.gif */ "./src/lib/libraries/decks/steps/chase-game-add-backdrop.LTR.gif");
/* harmony import */ var _steps_chase_game_add_sprite1_LTR_gif__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ./steps/chase-game-add-sprite1.LTR.gif */ "./src/lib/libraries/decks/steps/chase-game-add-sprite1.LTR.gif");
/* harmony import */ var _steps_chase_game_right_left_en_png__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ./steps/chase-game-right-left.en.png */ "./src/lib/libraries/decks/steps/chase-game-right-left.en.png");
/* harmony import */ var _steps_chase_game_up_down_en_png__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ./steps/chase-game-up-down.en.png */ "./src/lib/libraries/decks/steps/chase-game-up-down.en.png");
/* harmony import */ var _steps_chase_game_add_sprite2_LTR_gif__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ./steps/chase-game-add-sprite2.LTR.gif */ "./src/lib/libraries/decks/steps/chase-game-add-sprite2.LTR.gif");
/* harmony import */ var _steps_chase_game_move_randomly_en_png__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ./steps/chase-game-move-randomly.en.png */ "./src/lib/libraries/decks/steps/chase-game-move-randomly.en.png");
/* harmony import */ var _steps_chase_game_play_sound_en_png__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ./steps/chase-game-play-sound.en.png */ "./src/lib/libraries/decks/steps/chase-game-play-sound.en.png");
/* harmony import */ var _steps_chase_game_change_score_en_png__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! ./steps/chase-game-change-score.en.png */ "./src/lib/libraries/decks/steps/chase-game-change-score.en.png");
/* harmony import */ var _steps_pop_game_pick_sprite_LTR_gif__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! ./steps/pop-game-pick-sprite.LTR.gif */ "./src/lib/libraries/decks/steps/pop-game-pick-sprite.LTR.gif");
/* harmony import */ var _steps_pop_game_play_sound_en_png__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! ./steps/pop-game-play-sound.en.png */ "./src/lib/libraries/decks/steps/pop-game-play-sound.en.png");
/* harmony import */ var _steps_pop_game_change_score_en_png__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(/*! ./steps/pop-game-change-score.en.png */ "./src/lib/libraries/decks/steps/pop-game-change-score.en.png");
/* harmony import */ var _steps_pop_game_random_position_en_png__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(/*! ./steps/pop-game-random-position.en.png */ "./src/lib/libraries/decks/steps/pop-game-random-position.en.png");
/* harmony import */ var _steps_pop_game_change_color_en_png__WEBPACK_IMPORTED_MODULE_45__ = __webpack_require__(/*! ./steps/pop-game-change-color.en.png */ "./src/lib/libraries/decks/steps/pop-game-change-color.en.png");
/* harmony import */ var _steps_pop_game_reset_score_en_png__WEBPACK_IMPORTED_MODULE_46__ = __webpack_require__(/*! ./steps/pop-game-reset-score.en.png */ "./src/lib/libraries/decks/steps/pop-game-reset-score.en.png");
/* harmony import */ var _steps_animate_char_pick_sprite_LTR_gif__WEBPACK_IMPORTED_MODULE_47__ = __webpack_require__(/*! ./steps/animate-char-pick-sprite.LTR.gif */ "./src/lib/libraries/decks/steps/animate-char-pick-sprite.LTR.gif");
/* harmony import */ var _steps_animate_char_say_something_en_png__WEBPACK_IMPORTED_MODULE_48__ = __webpack_require__(/*! ./steps/animate-char-say-something.en.png */ "./src/lib/libraries/decks/steps/animate-char-say-something.en.png");
/* harmony import */ var _steps_animate_char_add_sound_en_png__WEBPACK_IMPORTED_MODULE_49__ = __webpack_require__(/*! ./steps/animate-char-add-sound.en.png */ "./src/lib/libraries/decks/steps/animate-char-add-sound.en.png");
/* harmony import */ var _steps_animate_char_talk_en_png__WEBPACK_IMPORTED_MODULE_50__ = __webpack_require__(/*! ./steps/animate-char-talk.en.png */ "./src/lib/libraries/decks/steps/animate-char-talk.en.png");
/* harmony import */ var _steps_animate_char_move_en_png__WEBPACK_IMPORTED_MODULE_51__ = __webpack_require__(/*! ./steps/animate-char-move.en.png */ "./src/lib/libraries/decks/steps/animate-char-move.en.png");
/* harmony import */ var _steps_animate_char_jump_en_png__WEBPACK_IMPORTED_MODULE_52__ = __webpack_require__(/*! ./steps/animate-char-jump.en.png */ "./src/lib/libraries/decks/steps/animate-char-jump.en.png");
/* harmony import */ var _steps_animate_char_change_color_en_png__WEBPACK_IMPORTED_MODULE_53__ = __webpack_require__(/*! ./steps/animate-char-change-color.en.png */ "./src/lib/libraries/decks/steps/animate-char-change-color.en.png");
/* harmony import */ var _steps_story_pick_backdrop_LTR_gif__WEBPACK_IMPORTED_MODULE_54__ = __webpack_require__(/*! ./steps/story-pick-backdrop.LTR.gif */ "./src/lib/libraries/decks/steps/story-pick-backdrop.LTR.gif");
/* harmony import */ var _steps_story_pick_sprite_LTR_gif__WEBPACK_IMPORTED_MODULE_55__ = __webpack_require__(/*! ./steps/story-pick-sprite.LTR.gif */ "./src/lib/libraries/decks/steps/story-pick-sprite.LTR.gif");
/* harmony import */ var _steps_story_say_something_en_png__WEBPACK_IMPORTED_MODULE_56__ = __webpack_require__(/*! ./steps/story-say-something.en.png */ "./src/lib/libraries/decks/steps/story-say-something.en.png");
/* harmony import */ var _steps_story_pick_sprite2_LTR_gif__WEBPACK_IMPORTED_MODULE_57__ = __webpack_require__(/*! ./steps/story-pick-sprite2.LTR.gif */ "./src/lib/libraries/decks/steps/story-pick-sprite2.LTR.gif");
/* harmony import */ var _steps_story_flip_en_gif__WEBPACK_IMPORTED_MODULE_58__ = __webpack_require__(/*! ./steps/story-flip.en.gif */ "./src/lib/libraries/decks/steps/story-flip.en.gif");
/* harmony import */ var _steps_story_conversation_en_png__WEBPACK_IMPORTED_MODULE_59__ = __webpack_require__(/*! ./steps/story-conversation.en.png */ "./src/lib/libraries/decks/steps/story-conversation.en.png");
/* harmony import */ var _steps_story_pick_backdrop2_LTR_gif__WEBPACK_IMPORTED_MODULE_60__ = __webpack_require__(/*! ./steps/story-pick-backdrop2.LTR.gif */ "./src/lib/libraries/decks/steps/story-pick-backdrop2.LTR.gif");
/* harmony import */ var _steps_story_switch_backdrop_en_png__WEBPACK_IMPORTED_MODULE_61__ = __webpack_require__(/*! ./steps/story-switch-backdrop.en.png */ "./src/lib/libraries/decks/steps/story-switch-backdrop.en.png");
/* harmony import */ var _steps_story_hide_character_en_png__WEBPACK_IMPORTED_MODULE_62__ = __webpack_require__(/*! ./steps/story-hide-character.en.png */ "./src/lib/libraries/decks/steps/story-hide-character.en.png");
/* harmony import */ var _steps_story_show_character_en_png__WEBPACK_IMPORTED_MODULE_63__ = __webpack_require__(/*! ./steps/story-show-character.en.png */ "./src/lib/libraries/decks/steps/story-show-character.en.png");
/* harmony import */ var _steps_video_add_extension_en_gif__WEBPACK_IMPORTED_MODULE_64__ = __webpack_require__(/*! ./steps/video-add-extension.en.gif */ "./src/lib/libraries/decks/steps/video-add-extension.en.gif");
/* harmony import */ var _steps_video_pet_en_png__WEBPACK_IMPORTED_MODULE_65__ = __webpack_require__(/*! ./steps/video-pet.en.png */ "./src/lib/libraries/decks/steps/video-pet.en.png");
/* harmony import */ var _steps_video_animate_en_png__WEBPACK_IMPORTED_MODULE_66__ = __webpack_require__(/*! ./steps/video-animate.en.png */ "./src/lib/libraries/decks/steps/video-animate.en.png");
/* harmony import */ var _steps_video_pop_en_png__WEBPACK_IMPORTED_MODULE_67__ = __webpack_require__(/*! ./steps/video-pop.en.png */ "./src/lib/libraries/decks/steps/video-pop.en.png");
/* harmony import */ var _steps_fly_choose_backdrop_LTR_gif__WEBPACK_IMPORTED_MODULE_68__ = __webpack_require__(/*! ./steps/fly-choose-backdrop.LTR.gif */ "./src/lib/libraries/decks/steps/fly-choose-backdrop.LTR.gif");
/* harmony import */ var _steps_fly_choose_character_LTR_png__WEBPACK_IMPORTED_MODULE_69__ = __webpack_require__(/*! ./steps/fly-choose-character.LTR.png */ "./src/lib/libraries/decks/steps/fly-choose-character.LTR.png");
/* harmony import */ var _steps_fly_say_something_en_png__WEBPACK_IMPORTED_MODULE_70__ = __webpack_require__(/*! ./steps/fly-say-something.en.png */ "./src/lib/libraries/decks/steps/fly-say-something.en.png");
/* harmony import */ var _steps_fly_make_interactive_en_png__WEBPACK_IMPORTED_MODULE_71__ = __webpack_require__(/*! ./steps/fly-make-interactive.en.png */ "./src/lib/libraries/decks/steps/fly-make-interactive.en.png");
/* harmony import */ var _steps_fly_object_to_collect_LTR_png__WEBPACK_IMPORTED_MODULE_72__ = __webpack_require__(/*! ./steps/fly-object-to-collect.LTR.png */ "./src/lib/libraries/decks/steps/fly-object-to-collect.LTR.png");
/* harmony import */ var _steps_fly_flying_heart_en_png__WEBPACK_IMPORTED_MODULE_73__ = __webpack_require__(/*! ./steps/fly-flying-heart.en.png */ "./src/lib/libraries/decks/steps/fly-flying-heart.en.png");
/* harmony import */ var _steps_fly_select_flyer_LTR_png__WEBPACK_IMPORTED_MODULE_74__ = __webpack_require__(/*! ./steps/fly-select-flyer.LTR.png */ "./src/lib/libraries/decks/steps/fly-select-flyer.LTR.png");
/* harmony import */ var _steps_fly_keep_score_en_png__WEBPACK_IMPORTED_MODULE_75__ = __webpack_require__(/*! ./steps/fly-keep-score.en.png */ "./src/lib/libraries/decks/steps/fly-keep-score.en.png");
/* harmony import */ var _steps_fly_choose_scenery_LTR_gif__WEBPACK_IMPORTED_MODULE_76__ = __webpack_require__(/*! ./steps/fly-choose-scenery.LTR.gif */ "./src/lib/libraries/decks/steps/fly-choose-scenery.LTR.gif");
/* harmony import */ var _steps_fly_move_scenery_en_png__WEBPACK_IMPORTED_MODULE_77__ = __webpack_require__(/*! ./steps/fly-move-scenery.en.png */ "./src/lib/libraries/decks/steps/fly-move-scenery.en.png");
/* harmony import */ var _steps_fly_switch_costume_en_png__WEBPACK_IMPORTED_MODULE_78__ = __webpack_require__(/*! ./steps/fly-switch-costume.en.png */ "./src/lib/libraries/decks/steps/fly-switch-costume.en.png");
/* harmony import */ var _steps_pong_add_backdrop_LTR_png__WEBPACK_IMPORTED_MODULE_79__ = __webpack_require__(/*! ./steps/pong-add-backdrop.LTR.png */ "./src/lib/libraries/decks/steps/pong-add-backdrop.LTR.png");
/* harmony import */ var _steps_pong_add_ball_sprite_LTR_png__WEBPACK_IMPORTED_MODULE_80__ = __webpack_require__(/*! ./steps/pong-add-ball-sprite.LTR.png */ "./src/lib/libraries/decks/steps/pong-add-ball-sprite.LTR.png");
/* harmony import */ var _steps_pong_bounce_around_en_png__WEBPACK_IMPORTED_MODULE_81__ = __webpack_require__(/*! ./steps/pong-bounce-around.en.png */ "./src/lib/libraries/decks/steps/pong-bounce-around.en.png");
/* harmony import */ var _steps_pong_add_a_paddle_LTR_gif__WEBPACK_IMPORTED_MODULE_82__ = __webpack_require__(/*! ./steps/pong-add-a-paddle.LTR.gif */ "./src/lib/libraries/decks/steps/pong-add-a-paddle.LTR.gif");
/* harmony import */ var _steps_pong_move_the_paddle_en_png__WEBPACK_IMPORTED_MODULE_83__ = __webpack_require__(/*! ./steps/pong-move-the-paddle.en.png */ "./src/lib/libraries/decks/steps/pong-move-the-paddle.en.png");
/* harmony import */ var _steps_pong_select_ball_LTR_png__WEBPACK_IMPORTED_MODULE_84__ = __webpack_require__(/*! ./steps/pong-select-ball.LTR.png */ "./src/lib/libraries/decks/steps/pong-select-ball.LTR.png");
/* harmony import */ var _steps_pong_add_code_to_ball_en_png__WEBPACK_IMPORTED_MODULE_85__ = __webpack_require__(/*! ./steps/pong-add-code-to-ball.en.png */ "./src/lib/libraries/decks/steps/pong-add-code-to-ball.en.png");
/* harmony import */ var _steps_pong_choose_score_en_png__WEBPACK_IMPORTED_MODULE_86__ = __webpack_require__(/*! ./steps/pong-choose-score.en.png */ "./src/lib/libraries/decks/steps/pong-choose-score.en.png");
/* harmony import */ var _steps_pong_insert_change_score_en_png__WEBPACK_IMPORTED_MODULE_87__ = __webpack_require__(/*! ./steps/pong-insert-change-score.en.png */ "./src/lib/libraries/decks/steps/pong-insert-change-score.en.png");
/* harmony import */ var _steps_pong_reset_score_en_png__WEBPACK_IMPORTED_MODULE_88__ = __webpack_require__(/*! ./steps/pong-reset-score.en.png */ "./src/lib/libraries/decks/steps/pong-reset-score.en.png");
/* harmony import */ var _steps_pong_add_line_LTR_gif__WEBPACK_IMPORTED_MODULE_89__ = __webpack_require__(/*! ./steps/pong-add-line.LTR.gif */ "./src/lib/libraries/decks/steps/pong-add-line.LTR.gif");
/* harmony import */ var _steps_pong_game_over_en_png__WEBPACK_IMPORTED_MODULE_90__ = __webpack_require__(/*! ./steps/pong-game-over.en.png */ "./src/lib/libraries/decks/steps/pong-game-over.en.png");
/* harmony import */ var _steps_imagine_type_what_you_want_en_png__WEBPACK_IMPORTED_MODULE_91__ = __webpack_require__(/*! ./steps/imagine-type-what-you-want.en.png */ "./src/lib/libraries/decks/steps/imagine-type-what-you-want.en.png");
/* harmony import */ var _steps_imagine_click_green_flag_en_png__WEBPACK_IMPORTED_MODULE_92__ = __webpack_require__(/*! ./steps/imagine-click-green-flag.en.png */ "./src/lib/libraries/decks/steps/imagine-click-green-flag.en.png");
/* harmony import */ var _steps_imagine_choose_backdrop_LTR_png__WEBPACK_IMPORTED_MODULE_93__ = __webpack_require__(/*! ./steps/imagine-choose-backdrop.LTR.png */ "./src/lib/libraries/decks/steps/imagine-choose-backdrop.LTR.png");
/* harmony import */ var _steps_imagine_choose_any_sprite_LTR_png__WEBPACK_IMPORTED_MODULE_94__ = __webpack_require__(/*! ./steps/imagine-choose-any-sprite.LTR.png */ "./src/lib/libraries/decks/steps/imagine-choose-any-sprite.LTR.png");
/* harmony import */ var _steps_imagine_fly_around_en_png__WEBPACK_IMPORTED_MODULE_95__ = __webpack_require__(/*! ./steps/imagine-fly-around.en.png */ "./src/lib/libraries/decks/steps/imagine-fly-around.en.png");
/* harmony import */ var _steps_imagine_choose_another_sprite_LTR_png__WEBPACK_IMPORTED_MODULE_96__ = __webpack_require__(/*! ./steps/imagine-choose-another-sprite.LTR.png */ "./src/lib/libraries/decks/steps/imagine-choose-another-sprite.LTR.png");
/* harmony import */ var _steps_imagine_left_right_en_png__WEBPACK_IMPORTED_MODULE_97__ = __webpack_require__(/*! ./steps/imagine-left-right.en.png */ "./src/lib/libraries/decks/steps/imagine-left-right.en.png");
/* harmony import */ var _steps_imagine_up_down_en_png__WEBPACK_IMPORTED_MODULE_98__ = __webpack_require__(/*! ./steps/imagine-up-down.en.png */ "./src/lib/libraries/decks/steps/imagine-up-down.en.png");
/* harmony import */ var _steps_imagine_change_costumes_en_png__WEBPACK_IMPORTED_MODULE_99__ = __webpack_require__(/*! ./steps/imagine-change-costumes.en.png */ "./src/lib/libraries/decks/steps/imagine-change-costumes.en.png");
/* harmony import */ var _steps_imagine_glide_to_point_en_png__WEBPACK_IMPORTED_MODULE_100__ = __webpack_require__(/*! ./steps/imagine-glide-to-point.en.png */ "./src/lib/libraries/decks/steps/imagine-glide-to-point.en.png");
/* harmony import */ var _steps_imagine_grow_shrink_en_png__WEBPACK_IMPORTED_MODULE_101__ = __webpack_require__(/*! ./steps/imagine-grow-shrink.en.png */ "./src/lib/libraries/decks/steps/imagine-grow-shrink.en.png");
/* harmony import */ var _steps_imagine_choose_another_backdrop_LTR_png__WEBPACK_IMPORTED_MODULE_102__ = __webpack_require__(/*! ./steps/imagine-choose-another-backdrop.LTR.png */ "./src/lib/libraries/decks/steps/imagine-choose-another-backdrop.LTR.png");
/* harmony import */ var _steps_imagine_switch_backdrops_en_png__WEBPACK_IMPORTED_MODULE_103__ = __webpack_require__(/*! ./steps/imagine-switch-backdrops.en.png */ "./src/lib/libraries/decks/steps/imagine-switch-backdrops.en.png");
/* harmony import */ var _steps_imagine_record_a_sound_en_gif__WEBPACK_IMPORTED_MODULE_104__ = __webpack_require__(/*! ./steps/imagine-record-a-sound.en.gif */ "./src/lib/libraries/decks/steps/imagine-record-a-sound.en.gif");
/* harmony import */ var _steps_imagine_choose_sound_en_png__WEBPACK_IMPORTED_MODULE_105__ = __webpack_require__(/*! ./steps/imagine-choose-sound.en.png */ "./src/lib/libraries/decks/steps/imagine-choose-sound.en.png");
/* harmony import */ var _steps_add_backdrop_LTR_png__WEBPACK_IMPORTED_MODULE_106__ = __webpack_require__(/*! ./steps/add-backdrop.LTR.png */ "./src/lib/libraries/decks/steps/add-backdrop.LTR.png");
/* harmony import */ var _steps_add_effects_en_png__WEBPACK_IMPORTED_MODULE_107__ = __webpack_require__(/*! ./steps/add-effects.en.png */ "./src/lib/libraries/decks/steps/add-effects.en.png");
/* harmony import */ var _steps_hide_show_en_png__WEBPACK_IMPORTED_MODULE_108__ = __webpack_require__(/*! ./steps/hide-show.en.png */ "./src/lib/libraries/decks/steps/hide-show.en.png");
/* harmony import */ var _steps_switch_costumes_en_png__WEBPACK_IMPORTED_MODULE_109__ = __webpack_require__(/*! ./steps/switch-costumes.en.png */ "./src/lib/libraries/decks/steps/switch-costumes.en.png");
/* harmony import */ var _steps_change_size_en_png__WEBPACK_IMPORTED_MODULE_110__ = __webpack_require__(/*! ./steps/change-size.en.png */ "./src/lib/libraries/decks/steps/change-size.en.png");
/* harmony import */ var _steps_spin_turn_en_png__WEBPACK_IMPORTED_MODULE_111__ = __webpack_require__(/*! ./steps/spin-turn.en.png */ "./src/lib/libraries/decks/steps/spin-turn.en.png");
/* harmony import */ var _steps_spin_point_in_direction_en_png__WEBPACK_IMPORTED_MODULE_112__ = __webpack_require__(/*! ./steps/spin-point-in-direction.en.png */ "./src/lib/libraries/decks/steps/spin-point-in-direction.en.png");
/* harmony import */ var _steps_record_a_sound_sounds_tab_en_png__WEBPACK_IMPORTED_MODULE_113__ = __webpack_require__(/*! ./steps/record-a-sound-sounds-tab.en.png */ "./src/lib/libraries/decks/steps/record-a-sound-sounds-tab.en.png");
/* harmony import */ var _steps_record_a_sound_click_record_en_png__WEBPACK_IMPORTED_MODULE_114__ = __webpack_require__(/*! ./steps/record-a-sound-click-record.en.png */ "./src/lib/libraries/decks/steps/record-a-sound-click-record.en.png");
/* harmony import */ var _steps_record_a_sound_press_record_button_en_png__WEBPACK_IMPORTED_MODULE_115__ = __webpack_require__(/*! ./steps/record-a-sound-press-record-button.en.png */ "./src/lib/libraries/decks/steps/record-a-sound-press-record-button.en.png");
/* harmony import */ var _steps_record_a_sound_choose_sound_en_png__WEBPACK_IMPORTED_MODULE_116__ = __webpack_require__(/*! ./steps/record-a-sound-choose-sound.en.png */ "./src/lib/libraries/decks/steps/record-a-sound-choose-sound.en.png");
/* harmony import */ var _steps_record_a_sound_play_your_sound_en_png__WEBPACK_IMPORTED_MODULE_117__ = __webpack_require__(/*! ./steps/record-a-sound-play-your-sound.en.png */ "./src/lib/libraries/decks/steps/record-a-sound-play-your-sound.en.png");
/* harmony import */ var _steps_move_arrow_keys_left_right_en_png__WEBPACK_IMPORTED_MODULE_118__ = __webpack_require__(/*! ./steps/move-arrow-keys-left-right.en.png */ "./src/lib/libraries/decks/steps/move-arrow-keys-left-right.en.png");
/* harmony import */ var _steps_move_arrow_keys_up_down_en_png__WEBPACK_IMPORTED_MODULE_119__ = __webpack_require__(/*! ./steps/move-arrow-keys-up-down.en.png */ "./src/lib/libraries/decks/steps/move-arrow-keys-up-down.en.png");
/* harmony import */ var _steps_glide_around_back_and_forth_en_png__WEBPACK_IMPORTED_MODULE_120__ = __webpack_require__(/*! ./steps/glide-around-back-and-forth.en.png */ "./src/lib/libraries/decks/steps/glide-around-back-and-forth.en.png");
/* harmony import */ var _steps_glide_around_point_en_png__WEBPACK_IMPORTED_MODULE_121__ = __webpack_require__(/*! ./steps/glide-around-point.en.png */ "./src/lib/libraries/decks/steps/glide-around-point.en.png");
/* harmony import */ var _steps_code_cartoon_01_say_something_en_png__WEBPACK_IMPORTED_MODULE_122__ = __webpack_require__(/*! ./steps/code-cartoon-01-say-something.en.png */ "./src/lib/libraries/decks/steps/code-cartoon-01-say-something.en.png");
/* harmony import */ var _steps_code_cartoon_02_animate_en_png__WEBPACK_IMPORTED_MODULE_123__ = __webpack_require__(/*! ./steps/code-cartoon-02-animate.en.png */ "./src/lib/libraries/decks/steps/code-cartoon-02-animate.en.png");
/* harmony import */ var _steps_code_cartoon_03_select_different_character_LTR_png__WEBPACK_IMPORTED_MODULE_124__ = __webpack_require__(/*! ./steps/code-cartoon-03-select-different-character.LTR.png */ "./src/lib/libraries/decks/steps/code-cartoon-03-select-different-character.LTR.png");
/* harmony import */ var _steps_code_cartoon_04_use_minus_sign_en_png__WEBPACK_IMPORTED_MODULE_125__ = __webpack_require__(/*! ./steps/code-cartoon-04-use-minus-sign.en.png */ "./src/lib/libraries/decks/steps/code-cartoon-04-use-minus-sign.en.png");
/* harmony import */ var _steps_code_cartoon_05_grow_shrink_en_png__WEBPACK_IMPORTED_MODULE_126__ = __webpack_require__(/*! ./steps/code-cartoon-05-grow-shrink.en.png */ "./src/lib/libraries/decks/steps/code-cartoon-05-grow-shrink.en.png");
/* harmony import */ var _steps_code_cartoon_06_select_another_different_character_LTR_png__WEBPACK_IMPORTED_MODULE_127__ = __webpack_require__(/*! ./steps/code-cartoon-06-select-another-different-character.LTR.png */ "./src/lib/libraries/decks/steps/code-cartoon-06-select-another-different-character.LTR.png");
/* harmony import */ var _steps_code_cartoon_07_jump_en_png__WEBPACK_IMPORTED_MODULE_128__ = __webpack_require__(/*! ./steps/code-cartoon-07-jump.en.png */ "./src/lib/libraries/decks/steps/code-cartoon-07-jump.en.png");
/* harmony import */ var _steps_code_cartoon_08_change_scenes_en_png__WEBPACK_IMPORTED_MODULE_129__ = __webpack_require__(/*! ./steps/code-cartoon-08-change-scenes.en.png */ "./src/lib/libraries/decks/steps/code-cartoon-08-change-scenes.en.png");
/* harmony import */ var _steps_code_cartoon_09_glide_around_en_png__WEBPACK_IMPORTED_MODULE_130__ = __webpack_require__(/*! ./steps/code-cartoon-09-glide-around.en.png */ "./src/lib/libraries/decks/steps/code-cartoon-09-glide-around.en.png");
/* harmony import */ var _steps_code_cartoon_10_change_costumes_en_png__WEBPACK_IMPORTED_MODULE_131__ = __webpack_require__(/*! ./steps/code-cartoon-10-change-costumes.en.png */ "./src/lib/libraries/decks/steps/code-cartoon-10-change-costumes.en.png");
/* harmony import */ var _steps_code_cartoon_11_choose_more_characters_LTR_png__WEBPACK_IMPORTED_MODULE_132__ = __webpack_require__(/*! ./steps/code-cartoon-11-choose-more-characters.LTR.png */ "./src/lib/libraries/decks/steps/code-cartoon-11-choose-more-characters.LTR.png");
/* harmony import */ var _steps_talking_2_choose_sprite_LTR_png__WEBPACK_IMPORTED_MODULE_133__ = __webpack_require__(/*! ./steps/talking-2-choose-sprite.LTR.png */ "./src/lib/libraries/decks/steps/talking-2-choose-sprite.LTR.png");
/* harmony import */ var _steps_talking_3_say_something_en_png__WEBPACK_IMPORTED_MODULE_134__ = __webpack_require__(/*! ./steps/talking-3-say-something.en.png */ "./src/lib/libraries/decks/steps/talking-3-say-something.en.png");
/* harmony import */ var _steps_talking_4_choose_backdrop_LTR_png__WEBPACK_IMPORTED_MODULE_135__ = __webpack_require__(/*! ./steps/talking-4-choose-backdrop.LTR.png */ "./src/lib/libraries/decks/steps/talking-4-choose-backdrop.LTR.png");
/* harmony import */ var _steps_talking_5_switch_backdrop_en_png__WEBPACK_IMPORTED_MODULE_136__ = __webpack_require__(/*! ./steps/talking-5-switch-backdrop.en.png */ "./src/lib/libraries/decks/steps/talking-5-switch-backdrop.en.png");
/* harmony import */ var _steps_talking_6_choose_another_sprite_LTR_png__WEBPACK_IMPORTED_MODULE_137__ = __webpack_require__(/*! ./steps/talking-6-choose-another-sprite.LTR.png */ "./src/lib/libraries/decks/steps/talking-6-choose-another-sprite.LTR.png");
/* harmony import */ var _steps_talking_7_move_around_en_png__WEBPACK_IMPORTED_MODULE_138__ = __webpack_require__(/*! ./steps/talking-7-move-around.en.png */ "./src/lib/libraries/decks/steps/talking-7-move-around.en.png");
/* harmony import */ var _steps_talking_8_choose_another_backdrop_LTR_png__WEBPACK_IMPORTED_MODULE_139__ = __webpack_require__(/*! ./steps/talking-8-choose-another-backdrop.LTR.png */ "./src/lib/libraries/decks/steps/talking-8-choose-another-backdrop.LTR.png");
/* harmony import */ var _steps_talking_9_animate_en_png__WEBPACK_IMPORTED_MODULE_140__ = __webpack_require__(/*! ./steps/talking-9-animate.en.png */ "./src/lib/libraries/decks/steps/talking-9-animate.en.png");
/* harmony import */ var _steps_talking_10_choose_third_backdrop_LTR_png__WEBPACK_IMPORTED_MODULE_141__ = __webpack_require__(/*! ./steps/talking-10-choose-third-backdrop.LTR.png */ "./src/lib/libraries/decks/steps/talking-10-choose-third-backdrop.LTR.png");
/* harmony import */ var _steps_talking_11_choose_sound_en_gif__WEBPACK_IMPORTED_MODULE_142__ = __webpack_require__(/*! ./steps/talking-11-choose-sound.en.gif */ "./src/lib/libraries/decks/steps/talking-11-choose-sound.en.gif");
/* harmony import */ var _steps_talking_12_dance_moves_en_png__WEBPACK_IMPORTED_MODULE_143__ = __webpack_require__(/*! ./steps/talking-12-dance-moves.en.png */ "./src/lib/libraries/decks/steps/talking-12-dance-moves.en.png");
/* harmony import */ var _steps_talking_13_ask_and_answer_en_png__WEBPACK_IMPORTED_MODULE_144__ = __webpack_require__(/*! ./steps/talking-13-ask-and-answer.en.png */ "./src/lib/libraries/decks/steps/talking-13-ask-and-answer.en.png");
// Intro




// Text to Speech











// Cartoon Network









// Add sprite


// Animate a name







// Make Music






// Chase-Game










// Clicker-Game (Pop Game)








// Animate A Character









// Tell A Story











// Video Sensing





// Make it Fly













// Pong














// Imagine a World
















// Add a Backdrop


// Add Effects


// Hide and Show


// Switch Costumes


// Change Size


// Spin



// Record a Sound






// Use Arrow Keys



// Glide Around



// Code a Cartoon












// Talking Tales













const enImages = {
  // Intro
  introMove: _steps_intro_1_move_en_gif__WEBPACK_IMPORTED_MODULE_0__,
  introSay: _steps_intro_2_say_en_gif__WEBPACK_IMPORTED_MODULE_1__,
  introGreenFlag: _steps_intro_3_green_flag_en_gif__WEBPACK_IMPORTED_MODULE_2__,
  // Text to Speech
  speechAddExtension: _steps_speech_add_extension_en_gif__WEBPACK_IMPORTED_MODULE_3__,
  speechSaySomething: _steps_speech_say_something_en_png__WEBPACK_IMPORTED_MODULE_4__,
  speechSetVoice: _steps_speech_set_voice_en_png__WEBPACK_IMPORTED_MODULE_5__,
  speechMoveAround: _steps_speech_move_around_en_png__WEBPACK_IMPORTED_MODULE_6__,
  speechAddBackdrop: _steps_pick_backdrop_LTR_gif__WEBPACK_IMPORTED_MODULE_7__,
  speechAddSprite: _steps_speech_add_sprite_LTR_gif__WEBPACK_IMPORTED_MODULE_8__,
  speechSong: _steps_speech_song_en_png__WEBPACK_IMPORTED_MODULE_9__,
  speechChangeColor: _steps_speech_change_color_en_png__WEBPACK_IMPORTED_MODULE_10__,
  speechSpin: _steps_speech_spin_en_png__WEBPACK_IMPORTED_MODULE_11__,
  speechGrowShrink: _steps_speech_grow_shrink_en_png__WEBPACK_IMPORTED_MODULE_12__,
  // Cartoon Network
  cnShowCharacter: _steps_cn_show_character_LTR_gif__WEBPACK_IMPORTED_MODULE_13__,
  cnSay: _steps_cn_say_en_png__WEBPACK_IMPORTED_MODULE_14__,
  cnGlide: _steps_cn_glide_en_png__WEBPACK_IMPORTED_MODULE_15__,
  cnPickSprite: _steps_cn_pick_sprite_LTR_gif__WEBPACK_IMPORTED_MODULE_16__,
  cnCollect: _steps_cn_collect_en_png__WEBPACK_IMPORTED_MODULE_17__,
  cnVariable: _steps_add_variable_en_gif__WEBPACK_IMPORTED_MODULE_18__,
  cnScore: _steps_cn_score_en_png__WEBPACK_IMPORTED_MODULE_19__,
  cnBackdrop: _steps_cn_backdrop_en_png__WEBPACK_IMPORTED_MODULE_20__,
  // Add sprite
  addSprite: _steps_add_sprite_LTR_gif__WEBPACK_IMPORTED_MODULE_21__,
  // Animate a name
  namePickLetter: _steps_name_pick_letter_LTR_gif__WEBPACK_IMPORTED_MODULE_22__,
  namePlaySound: _steps_name_play_sound_en_png__WEBPACK_IMPORTED_MODULE_23__,
  namePickLetter2: _steps_name_pick_letter2_LTR_gif__WEBPACK_IMPORTED_MODULE_24__,
  nameChangeColor: _steps_name_change_color_en_png__WEBPACK_IMPORTED_MODULE_25__,
  nameSpin: _steps_name_spin_en_png__WEBPACK_IMPORTED_MODULE_26__,
  nameGrow: _steps_name_grow_en_png__WEBPACK_IMPORTED_MODULE_27__,
  // Make-Music
  musicPickInstrument: _steps_music_pick_instrument_LTR_gif__WEBPACK_IMPORTED_MODULE_28__,
  musicPlaySound: _steps_music_play_sound_en_png__WEBPACK_IMPORTED_MODULE_29__,
  musicMakeSong: _steps_music_make_song_en_png__WEBPACK_IMPORTED_MODULE_30__,
  musicMakeBeat: _steps_music_make_beat_en_png__WEBPACK_IMPORTED_MODULE_31__,
  musicMakeBeatbox: _steps_music_make_beatbox_en_png__WEBPACK_IMPORTED_MODULE_32__,
  // Chase-Game
  chaseGameAddBackdrop: _steps_chase_game_add_backdrop_LTR_gif__WEBPACK_IMPORTED_MODULE_33__,
  chaseGameAddSprite1: _steps_chase_game_add_sprite1_LTR_gif__WEBPACK_IMPORTED_MODULE_34__,
  chaseGameRightLeft: _steps_chase_game_right_left_en_png__WEBPACK_IMPORTED_MODULE_35__,
  chaseGameUpDown: _steps_chase_game_up_down_en_png__WEBPACK_IMPORTED_MODULE_36__,
  chaseGameAddSprite2: _steps_chase_game_add_sprite2_LTR_gif__WEBPACK_IMPORTED_MODULE_37__,
  chaseGameMoveRandomly: _steps_chase_game_move_randomly_en_png__WEBPACK_IMPORTED_MODULE_38__,
  chaseGamePlaySound: _steps_chase_game_play_sound_en_png__WEBPACK_IMPORTED_MODULE_39__,
  chaseGameAddVariable: _steps_add_variable_en_gif__WEBPACK_IMPORTED_MODULE_18__,
  chaseGameChangeScore: _steps_chase_game_change_score_en_png__WEBPACK_IMPORTED_MODULE_40__,
  // Make-A-Pop/Clicker Game
  popGamePickSprite: _steps_pop_game_pick_sprite_LTR_gif__WEBPACK_IMPORTED_MODULE_41__,
  popGamePlaySound: _steps_pop_game_play_sound_en_png__WEBPACK_IMPORTED_MODULE_42__,
  popGameAddScore: _steps_add_variable_en_gif__WEBPACK_IMPORTED_MODULE_18__,
  popGameChangeScore: _steps_pop_game_change_score_en_png__WEBPACK_IMPORTED_MODULE_43__,
  popGameRandomPosition: _steps_pop_game_random_position_en_png__WEBPACK_IMPORTED_MODULE_44__,
  popGameChangeColor: _steps_pop_game_change_color_en_png__WEBPACK_IMPORTED_MODULE_45__,
  popGameResetScore: _steps_pop_game_reset_score_en_png__WEBPACK_IMPORTED_MODULE_46__,
  // Animate A Character
  animateCharPickBackdrop: _steps_pick_backdrop_LTR_gif__WEBPACK_IMPORTED_MODULE_7__,
  animateCharPickSprite: _steps_animate_char_pick_sprite_LTR_gif__WEBPACK_IMPORTED_MODULE_47__,
  animateCharSaySomething: _steps_animate_char_say_something_en_png__WEBPACK_IMPORTED_MODULE_48__,
  animateCharAddSound: _steps_animate_char_add_sound_en_png__WEBPACK_IMPORTED_MODULE_49__,
  animateCharTalk: _steps_animate_char_talk_en_png__WEBPACK_IMPORTED_MODULE_50__,
  animateCharMove: _steps_animate_char_move_en_png__WEBPACK_IMPORTED_MODULE_51__,
  animateCharJump: _steps_animate_char_jump_en_png__WEBPACK_IMPORTED_MODULE_52__,
  animateCharChangeColor: _steps_animate_char_change_color_en_png__WEBPACK_IMPORTED_MODULE_53__,
  // Tell A Story
  storyPickBackdrop: _steps_story_pick_backdrop_LTR_gif__WEBPACK_IMPORTED_MODULE_54__,
  storyPickSprite: _steps_story_pick_sprite_LTR_gif__WEBPACK_IMPORTED_MODULE_55__,
  storySaySomething: _steps_story_say_something_en_png__WEBPACK_IMPORTED_MODULE_56__,
  storyPickSprite2: _steps_story_pick_sprite2_LTR_gif__WEBPACK_IMPORTED_MODULE_57__,
  storyFlip: _steps_story_flip_en_gif__WEBPACK_IMPORTED_MODULE_58__,
  storyConversation: _steps_story_conversation_en_png__WEBPACK_IMPORTED_MODULE_59__,
  storyPickBackdrop2: _steps_story_pick_backdrop2_LTR_gif__WEBPACK_IMPORTED_MODULE_60__,
  storySwitchBackdrop: _steps_story_switch_backdrop_en_png__WEBPACK_IMPORTED_MODULE_61__,
  storyHideCharacter: _steps_story_hide_character_en_png__WEBPACK_IMPORTED_MODULE_62__,
  storyShowCharacter: _steps_story_show_character_en_png__WEBPACK_IMPORTED_MODULE_63__,
  // Video Sensing
  videoAddExtension: _steps_video_add_extension_en_gif__WEBPACK_IMPORTED_MODULE_64__,
  videoPet: _steps_video_pet_en_png__WEBPACK_IMPORTED_MODULE_65__,
  videoAnimate: _steps_video_animate_en_png__WEBPACK_IMPORTED_MODULE_66__,
  videoPop: _steps_video_pop_en_png__WEBPACK_IMPORTED_MODULE_67__,
  // Make it Fly
  flyChooseBackdrop: _steps_fly_choose_backdrop_LTR_gif__WEBPACK_IMPORTED_MODULE_68__,
  flyChooseCharacter: _steps_fly_choose_character_LTR_png__WEBPACK_IMPORTED_MODULE_69__,
  flySaySomething: _steps_fly_say_something_en_png__WEBPACK_IMPORTED_MODULE_70__,
  flyMoveArrows: _steps_fly_make_interactive_en_png__WEBPACK_IMPORTED_MODULE_71__,
  flyChooseObject: _steps_fly_object_to_collect_LTR_png__WEBPACK_IMPORTED_MODULE_72__,
  flyFlyingObject: _steps_fly_flying_heart_en_png__WEBPACK_IMPORTED_MODULE_73__,
  flySelectFlyingSprite: _steps_fly_select_flyer_LTR_png__WEBPACK_IMPORTED_MODULE_74__,
  flyAddScore: _steps_add_variable_en_gif__WEBPACK_IMPORTED_MODULE_18__,
  flyKeepScore: _steps_fly_keep_score_en_png__WEBPACK_IMPORTED_MODULE_75__,
  flyAddScenery: _steps_fly_choose_scenery_LTR_gif__WEBPACK_IMPORTED_MODULE_76__,
  flyMoveScenery: _steps_fly_move_scenery_en_png__WEBPACK_IMPORTED_MODULE_77__,
  flySwitchLooks: _steps_fly_switch_costume_en_png__WEBPACK_IMPORTED_MODULE_78__,
  // Pong
  pongAddBackdrop: _steps_pong_add_backdrop_LTR_png__WEBPACK_IMPORTED_MODULE_79__,
  pongAddBallSprite: _steps_pong_add_ball_sprite_LTR_png__WEBPACK_IMPORTED_MODULE_80__,
  pongBounceAround: _steps_pong_bounce_around_en_png__WEBPACK_IMPORTED_MODULE_81__,
  pongAddPaddle: _steps_pong_add_a_paddle_LTR_gif__WEBPACK_IMPORTED_MODULE_82__,
  pongMoveThePaddle: _steps_pong_move_the_paddle_en_png__WEBPACK_IMPORTED_MODULE_83__,
  pongSelectBallSprite: _steps_pong_select_ball_LTR_png__WEBPACK_IMPORTED_MODULE_84__,
  pongAddMoreCodeToBall: _steps_pong_add_code_to_ball_en_png__WEBPACK_IMPORTED_MODULE_85__,
  pongAddAScore: _steps_add_variable_en_gif__WEBPACK_IMPORTED_MODULE_18__,
  pongChooseScoreFromMenu: _steps_pong_choose_score_en_png__WEBPACK_IMPORTED_MODULE_86__,
  pongInsertChangeScoreBlock: _steps_pong_insert_change_score_en_png__WEBPACK_IMPORTED_MODULE_87__,
  pongResetScore: _steps_pong_reset_score_en_png__WEBPACK_IMPORTED_MODULE_88__,
  pongAddLineSprite: _steps_pong_add_line_LTR_gif__WEBPACK_IMPORTED_MODULE_89__,
  pongGameOver: _steps_pong_game_over_en_png__WEBPACK_IMPORTED_MODULE_90__,
  // Imagine a World
  imagineTypeWhatYouWant: _steps_imagine_type_what_you_want_en_png__WEBPACK_IMPORTED_MODULE_91__,
  imagineClickGreenFlag: _steps_imagine_click_green_flag_en_png__WEBPACK_IMPORTED_MODULE_92__,
  imagineChooseBackdrop: _steps_imagine_choose_backdrop_LTR_png__WEBPACK_IMPORTED_MODULE_93__,
  imagineChooseSprite: _steps_imagine_choose_any_sprite_LTR_png__WEBPACK_IMPORTED_MODULE_94__,
  imagineFlyAround: _steps_imagine_fly_around_en_png__WEBPACK_IMPORTED_MODULE_95__,
  imagineChooseAnotherSprite: _steps_imagine_choose_another_sprite_LTR_png__WEBPACK_IMPORTED_MODULE_96__,
  imagineLeftRight: _steps_imagine_left_right_en_png__WEBPACK_IMPORTED_MODULE_97__,
  imagineUpDown: _steps_imagine_up_down_en_png__WEBPACK_IMPORTED_MODULE_98__,
  imagineChangeCostumes: _steps_imagine_change_costumes_en_png__WEBPACK_IMPORTED_MODULE_99__,
  imagineGlideToPoint: _steps_imagine_glide_to_point_en_png__WEBPACK_IMPORTED_MODULE_100__,
  imagineGrowShrink: _steps_imagine_grow_shrink_en_png__WEBPACK_IMPORTED_MODULE_101__,
  imagineChooseAnotherBackdrop: _steps_imagine_choose_another_backdrop_LTR_png__WEBPACK_IMPORTED_MODULE_102__,
  imagineSwitchBackdrops: _steps_imagine_switch_backdrops_en_png__WEBPACK_IMPORTED_MODULE_103__,
  imagineRecordASound: _steps_imagine_record_a_sound_en_gif__WEBPACK_IMPORTED_MODULE_104__,
  imagineChooseSound: _steps_imagine_choose_sound_en_png__WEBPACK_IMPORTED_MODULE_105__,
  // Add a Backdrop
  addBackdrop: _steps_add_backdrop_LTR_png__WEBPACK_IMPORTED_MODULE_106__,
  // Add Effects
  addEffects: _steps_add_effects_en_png__WEBPACK_IMPORTED_MODULE_107__,
  // Hide and Show
  hideAndShow: _steps_hide_show_en_png__WEBPACK_IMPORTED_MODULE_108__,
  // Switch Costumes
  switchCostumes: _steps_switch_costumes_en_png__WEBPACK_IMPORTED_MODULE_109__,
  // Change Size
  changeSize: _steps_change_size_en_png__WEBPACK_IMPORTED_MODULE_110__,
  // Spin
  spinTurn: _steps_spin_turn_en_png__WEBPACK_IMPORTED_MODULE_111__,
  spinPointInDirection: _steps_spin_point_in_direction_en_png__WEBPACK_IMPORTED_MODULE_112__,
  // Record a Sound
  recordASoundSoundsTab: _steps_record_a_sound_sounds_tab_en_png__WEBPACK_IMPORTED_MODULE_113__,
  recordASoundClickRecord: _steps_record_a_sound_click_record_en_png__WEBPACK_IMPORTED_MODULE_114__,
  recordASoundPressRecordButton: _steps_record_a_sound_press_record_button_en_png__WEBPACK_IMPORTED_MODULE_115__,
  recordASoundChooseSound: _steps_record_a_sound_choose_sound_en_png__WEBPACK_IMPORTED_MODULE_116__,
  recordASoundPlayYourSound: _steps_record_a_sound_play_your_sound_en_png__WEBPACK_IMPORTED_MODULE_117__,
  // Use Arrow Keys
  moveArrowKeysLeftRight: _steps_move_arrow_keys_left_right_en_png__WEBPACK_IMPORTED_MODULE_118__,
  moveArrowKeysUpDown: _steps_move_arrow_keys_up_down_en_png__WEBPACK_IMPORTED_MODULE_119__,
  // Glide Around
  glideAroundBackAndForth: _steps_glide_around_back_and_forth_en_png__WEBPACK_IMPORTED_MODULE_120__,
  glideAroundPoint: _steps_glide_around_point_en_png__WEBPACK_IMPORTED_MODULE_121__,
  // Code a Cartoon
  codeCartoonSaySomething: _steps_code_cartoon_01_say_something_en_png__WEBPACK_IMPORTED_MODULE_122__,
  codeCartoonAnimate: _steps_code_cartoon_02_animate_en_png__WEBPACK_IMPORTED_MODULE_123__,
  codeCartoonSelectDifferentCharacter: _steps_code_cartoon_03_select_different_character_LTR_png__WEBPACK_IMPORTED_MODULE_124__,
  codeCartoonUseMinusSign: _steps_code_cartoon_04_use_minus_sign_en_png__WEBPACK_IMPORTED_MODULE_125__,
  codeCartoonGrowShrink: _steps_code_cartoon_05_grow_shrink_en_png__WEBPACK_IMPORTED_MODULE_126__,
  codeCartoonSelectDifferentCharacter2: _steps_code_cartoon_06_select_another_different_character_LTR_png__WEBPACK_IMPORTED_MODULE_127__,
  codeCartoonJump: _steps_code_cartoon_07_jump_en_png__WEBPACK_IMPORTED_MODULE_128__,
  codeCartoonChangeScenes: _steps_code_cartoon_08_change_scenes_en_png__WEBPACK_IMPORTED_MODULE_129__,
  codeCartoonGlideAround: _steps_code_cartoon_09_glide_around_en_png__WEBPACK_IMPORTED_MODULE_130__,
  codeCartoonChangeCostumes: _steps_code_cartoon_10_change_costumes_en_png__WEBPACK_IMPORTED_MODULE_131__,
  codeCartoonChooseMoreCharacters: _steps_code_cartoon_11_choose_more_characters_LTR_png__WEBPACK_IMPORTED_MODULE_132__,
  // Talking Tales
  talesAddExtension: _steps_speech_add_extension_en_gif__WEBPACK_IMPORTED_MODULE_3__,
  talesChooseSprite: _steps_talking_2_choose_sprite_LTR_png__WEBPACK_IMPORTED_MODULE_133__,
  talesSaySomething: _steps_talking_3_say_something_en_png__WEBPACK_IMPORTED_MODULE_134__,
  talesAskAnswer: _steps_talking_13_ask_and_answer_en_png__WEBPACK_IMPORTED_MODULE_144__,
  talesChooseBackdrop: _steps_talking_4_choose_backdrop_LTR_png__WEBPACK_IMPORTED_MODULE_135__,
  talesSwitchBackdrop: _steps_talking_5_switch_backdrop_en_png__WEBPACK_IMPORTED_MODULE_136__,
  talesChooseAnotherSprite: _steps_talking_6_choose_another_sprite_LTR_png__WEBPACK_IMPORTED_MODULE_137__,
  talesMoveAround: _steps_talking_7_move_around_en_png__WEBPACK_IMPORTED_MODULE_138__,
  talesChooseAnotherBackdrop: _steps_talking_8_choose_another_backdrop_LTR_png__WEBPACK_IMPORTED_MODULE_139__,
  talesAnimateTalking: _steps_talking_9_animate_en_png__WEBPACK_IMPORTED_MODULE_140__,
  talesChooseThirdBackdrop: _steps_talking_10_choose_third_backdrop_LTR_png__WEBPACK_IMPORTED_MODULE_141__,
  talesChooseSound: _steps_talking_11_choose_sound_en_gif__WEBPACK_IMPORTED_MODULE_142__,
  talesDanceMoves: _steps_talking_12_dance_moves_en_png__WEBPACK_IMPORTED_MODULE_143__
};


/***/ }),

/***/ "./src/lib/libraries/decks/index.jsx":
/*!*******************************************!*\
  !*** ./src/lib/libraries/decks/index.jsx ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CATEGORIES: () => (/* reexport safe */ _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _thumbnails_getting_started_jpg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./thumbnails/getting-started.jpg */ "./src/lib/libraries/decks/thumbnails/getting-started.jpg");
/* harmony import */ var _thumbnails_getting_started_asl_png__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./thumbnails/getting-started-asl.png */ "./src/lib/libraries/decks/thumbnails/getting-started-asl.png");
/* harmony import */ var _thumbnails_text_to_speech_jpg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./thumbnails/text-to-speech.jpg */ "./src/lib/libraries/decks/thumbnails/text-to-speech.jpg");
/* harmony import */ var _thumbnails_cartoon_network_jpg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./thumbnails/cartoon-network.jpg */ "./src/lib/libraries/decks/thumbnails/cartoon-network.jpg");
/* harmony import */ var _thumbnails_add_sprite_jpg__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./thumbnails/add-sprite.jpg */ "./src/lib/libraries/decks/thumbnails/add-sprite.jpg");
/* harmony import */ var _thumbnails_animate_a_name_jpg__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./thumbnails/animate-a-name.jpg */ "./src/lib/libraries/decks/thumbnails/animate-a-name.jpg");
/* harmony import */ var _thumbnails_make_music_jpg__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./thumbnails/make-music.jpg */ "./src/lib/libraries/decks/thumbnails/make-music.jpg");
/* harmony import */ var _thumbnails_chase_game_jpg__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./thumbnails/chase-game.jpg */ "./src/lib/libraries/decks/thumbnails/chase-game.jpg");
/* harmony import */ var _thumbnails_pop_game_jpg__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./thumbnails/pop-game.jpg */ "./src/lib/libraries/decks/thumbnails/pop-game.jpg");
/* harmony import */ var _thumbnails_animate_a_character_jpg__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./thumbnails/animate-a-character.jpg */ "./src/lib/libraries/decks/thumbnails/animate-a-character.jpg");
/* harmony import */ var _thumbnails_tell_a_story_jpg__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./thumbnails/tell-a-story.jpg */ "./src/lib/libraries/decks/thumbnails/tell-a-story.jpg");
/* harmony import */ var _thumbnails_video_sensing_jpg__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./thumbnails/video-sensing.jpg */ "./src/lib/libraries/decks/thumbnails/video-sensing.jpg");
/* harmony import */ var _thumbnails_make_it_fly_jpg__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./thumbnails/make-it-fly.jpg */ "./src/lib/libraries/decks/thumbnails/make-it-fly.jpg");
/* harmony import */ var _thumbnails_pong_jpg__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./thumbnails/pong.jpg */ "./src/lib/libraries/decks/thumbnails/pong.jpg");
/* harmony import */ var _thumbnails_imagine_jpg__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./thumbnails/imagine.jpg */ "./src/lib/libraries/decks/thumbnails/imagine.jpg");
/* harmony import */ var _thumbnails_code_a_cartoon_jpg__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./thumbnails/code-a-cartoon.jpg */ "./src/lib/libraries/decks/thumbnails/code-a-cartoon.jpg");
/* harmony import */ var _thumbnails_talking_png__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./thumbnails/talking.png */ "./src/lib/libraries/decks/thumbnails/talking.png");
/* harmony import */ var _thumbnails_record_a_sound_jpg__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./thumbnails/record-a-sound.jpg */ "./src/lib/libraries/decks/thumbnails/record-a-sound.jpg");
/* harmony import */ var _thumbnails_glide_around_jpg__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ./thumbnails/glide-around.jpg */ "./src/lib/libraries/decks/thumbnails/glide-around.jpg");
/* harmony import */ var _thumbnails_change_size_jpg__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./thumbnails/change-size.jpg */ "./src/lib/libraries/decks/thumbnails/change-size.jpg");
/* harmony import */ var _thumbnails_animate_sprite_jpg__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./thumbnails/animate-sprite.jpg */ "./src/lib/libraries/decks/thumbnails/animate-sprite.jpg");
/* harmony import */ var _thumbnails_hide_and_show_jpg__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./thumbnails/hide-and-show.jpg */ "./src/lib/libraries/decks/thumbnails/hide-and-show.jpg");
/* harmony import */ var _thumbnails_add_backdrop_jpg__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ./thumbnails/add-backdrop.jpg */ "./src/lib/libraries/decks/thumbnails/add-backdrop.jpg");
/* harmony import */ var _thumbnails_add_effects_jpg__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ./thumbnails/add-effects.jpg */ "./src/lib/libraries/decks/thumbnails/add-effects.jpg");
/* harmony import */ var _thumbnails_move_arrow_keys_jpg__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ./thumbnails/move-arrow-keys.jpg */ "./src/lib/libraries/decks/thumbnails/move-arrow-keys.jpg");
/* harmony import */ var _thumbnails_spin_jpg__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ./thumbnails/spin.jpg */ "./src/lib/libraries/decks/thumbnails/spin.jpg");
/* harmony import */ var _metadata__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ./metadata */ "./src/lib/libraries/decks/metadata.js");



// Tutorial thumbnails: Avoid using any text that would need to be
// translated in thumbnails.
// Intro


// Getting Started ASL


// Text to Speech


// Cartoon Network


// Add sprite


// Animate a name


// Make-Music


// Chase-Game


// Make-A-Game


// Animate A Character


// Tell A Story


// Video Sensing


// Make-it-Fly


// Pong


// Imagine a World


// Code a Cartoon


// Talking Tales


// Videos











/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  'intro-move-sayhello': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Getting Started",
      id: "gui.howtos.intro-move-sayhello-hat.name"
    }),
    tags: ['help', 'stuck', 'how', 'can', 'say'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.gettingStarted,
    img: _thumbnails_getting_started_jpg__WEBPACK_IMPORTED_MODULE_2__,
    steps: [{
      video: 'intro-move-sayhello'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a move block",
        id: "gui.howtos.intro-move.step_stepMove"
      }),
      image: 'introMove'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a say block",
        id: "gui.howtos.add-a-move-block.step_stepSay"
      }),
      image: 'introSay'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Click the green flag to start",
        id: "gui.howtos.add-a-move-block.step_stepGreenFlag"
      }),
      image: 'introGreenFlag'
    }, {
      deckIds: ['add-a-backdrop', 'add-sprite']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['intro-move-sayhello']
  },
  'intro-getting-started-ASL': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Getting Started - ASL",
      id: "gui.howtos.intro-getting-started-ASL.name"
    }),
    tags: ['help', 'stuck', 'how', 'can', 'say', 'asl', 'deaf', 'accessibile', 'hear'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.gettingStarted,
    img: _thumbnails_getting_started_asl_png__WEBPACK_IMPORTED_MODULE_3__,
    steps: [{
      video: 'intro-getting-started-ASL'
    }, {
      deckIds: ['add-a-backdrop', 'add-sprite']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['intro-getting-started-ASL']
  },
  'animate-a-name': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Animate a Name",
      id: "gui.howtos.animate-a-name.name"
    }),
    img: _thumbnails_animate_a_name_jpg__WEBPACK_IMPORTED_MODULE_7__,
    tags: ['animation', 'art', 'spin', 'grow'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.prompts,
    steps: [{
      video: 'animate-a-name'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Pick a Letter Sprite",
        id: "gui.howtos.animate-a-name.step_AnimatePickLetter"
      }),
      image: 'namePickLetter'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Play a Sound When Clicked",
        id: "gui.howtos.animate-a-name.step_AnimatePlaySound"
      }),
      image: 'namePlaySound'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Pick Another Letter Sprite",
        id: "gui.howtos.animate-a-name.step_AnimatePickLetter2"
      }),
      image: 'namePickLetter2'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Change color",
        id: "gui.howtos.animate-a-name.step_AnimateChangeColor"
      }),
      image: 'nameChangeColor'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Pick Another Letter Sprite & Make It Spin",
        id: "gui.howtos.animate-a-name.step_AnimateSpin"
      }),
      image: 'nameSpin'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Pick Another Letter Sprite & Make It Grow",
        id: "gui.howtos.animate-a-name.step_AnimateGrow"
      }),
      image: 'nameGrow'
    }, {
      deckIds: ['add-a-backdrop', 'glide-around']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['animate-a-name']
  },
  'Animate-A-Character': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Animate A Character",
      id: "gui.howtos.animate-char.name"
    }),
    img: _thumbnails_animate_a_character_jpg__WEBPACK_IMPORTED_MODULE_11__,
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.prompts,
    steps: [{
      video: 's228u3g5u9'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Backdrop",
        id: "gui.howtos.animate-char.step_addbg"
      }),
      image: 'animateCharPickBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Sprite",
        id: "gui.howtos.animate-char.step_addsprite"
      }),
      image: 'animateCharPickSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Say Something",
        id: "gui.howtos.animate-char.step_saysomething"
      }),
      image: 'animateCharSaySomething'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add Sound",
        id: "gui.howtos.animate-char.step_addsound"
      }),
      image: 'animateCharAddSound'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Animate Talking",
        id: "gui.howtos.animate-char.step_animatetalking"
      }),
      image: 'animateCharTalk'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move Using Arrow Keys",
        id: "gui.howtos.animate-char.step_arrowkeys"
      }),
      image: 'animateCharMove'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Jump",
        id: "gui.howtos.animate-char.step_jump"
      }),
      image: 'animateCharJump'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Change Color",
        id: "gui.howtos.animate-char.step_changecolor"
      }),
      image: 'animateCharChangeColor'
    }, {
      deckIds: ['code-cartoon', 'Tell-A-Story']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['Animate-A-Character']
  },
  'Tell-A-Story': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Create A Story",
      id: "gui.howtos.story.name"
    }),
    img: _thumbnails_tell_a_story_jpg__WEBPACK_IMPORTED_MODULE_12__,
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.prompts,
    steps: [{
      video: 'stah7jjorp'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Backdrop",
        id: "gui.howtos.story.step_addbg"
      }),
      image: 'storyPickBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Character",
        id: "gui.howtos.story.step_addsprite"
      }),
      image: 'storyPickSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Say Something",
        id: "gui.howtos.story.step_saysomething"
      }),
      image: 'storySaySomething'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add Another Character",
        id: "gui.howtos.story.step_addanothersprite"
      }),
      image: 'storyPickSprite2'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Flip Direction",
        id: "gui.howtos.story.step_flip"
      }),
      image: 'storyFlip'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Have A Conversation",
        id: "gui.howtos.story.step_conversation"
      }),
      image: 'storyConversation'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add Another Backdrop",
        id: "gui.howtos.story.addanotherbg"
      }),
      image: 'storyPickBackdrop2'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Switch Backdrops",
        id: "gui.howtos.story.step_swithbg"
      }),
      image: 'storySwitchBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Hide a Character",
        id: "gui.howtos.story.step_hidewizard"
      }),
      image: 'storyHideCharacter'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Show a Character",
        id: "gui.howtos.story.step_showwizard"
      }),
      image: 'storyShowCharacter'
    }, {
      deckIds: ['say-it-out-loud', 'record-a-sound']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['Tell-A-Story']
  },
  'say-it-out-loud': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Create Animations That Talk",
      id: "gui.howtos.say-it-out-loud"
    }),
    img: _thumbnails_text_to_speech_jpg__WEBPACK_IMPORTED_MODULE_4__,
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.prompts,
    steps: [{
      video: 'k54n8uwcty',
      trackingPixel: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
        src: "https://code.org/api/hour/begin_scratch_talk.png"
      })
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add the Text to Speech blocks",
        id: "gui.howtos.say-it-out-loud.step_AddTXTextension"
      }),
      image: 'speechAddExtension'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Say Something",
        id: "gui.howtos.say-it-out-loud.step_TXTSpeech"
      }),
      image: 'speechSaySomething'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Set a Voice",
        id: "gui.howtos.say-it-out-loud_TXTSetVoice"
      }),
      image: 'speechSetVoice'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move Around",
        id: "gui.howtos.say-it-out-loud.step_TXTMove"
      }),
      image: 'speechMoveAround'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Backdrop",
        id: "gui.howtos.say-it-out-loud.step_TXTBackdrop"
      }),
      image: 'speechAddBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add Another Character",
        id: "gui.howtos.say-it-out-loud.step_TXTAddSprite"
      }),
      image: 'speechAddSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Perform a Song",
        id: "gui.howtos.say-it-out-loud.step_TXTSong"
      }),
      image: 'speechSong'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Change Color",
        id: "gui.howtos.say-it-out-loud.step_TXTColor"
      }),
      image: 'speechChangeColor'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Spin Around",
        id: "gui.howtos.say-it-out-loud.step_TXTSpin"
      }),
      image: 'speechSpin'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Grow and Shrink",
        id: "gui.howtos.say-it-out-loud.step_TXTGrow"
      }),
      image: 'speechGrowShrink'
    }, {
      deckIds: ['animate-a-name', 'talking']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['say-it-out-loud']
  },
  'imagine': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Imagine a World",
      id: "gui.howtos.imagine"
    }),
    tags: ['imagine'],
    img: _thumbnails_imagine_jpg__WEBPACK_IMPORTED_MODULE_16__,
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.prompts,
    steps: [{
      video: 'imagine'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Type What You Want to Say",
        id: "gui.howtos.imagine.step_imagineTypeWhatYouWant"
      }),
      image: 'imagineTypeWhatYouWant'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Click the Green Flag to Start",
        id: "gui.howtos.imagine.step_imagineClickGreenFlag"
      }),
      image: 'imagineClickGreenFlag'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose Any Backdrop",
        id: "gui.howtos.imagine.step_imagineChooseBackdrop"
      }),
      image: 'imagineChooseBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose Any Sprite",
        id: "gui.howtos.imagine.step_imagineChooseSprite"
      }),
      image: 'imagineChooseSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Press the Space Key to Glide",
        id: "gui.howtos.imagine.step_imagineFlyAround"
      }),
      image: 'imagineFlyAround'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose Another Sprite",
        id: "gui.howtos.imagine.step_imagineChooseAnotherSprite"
      }),
      image: 'imagineChooseAnotherSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move Left-Right",
        id: "gui.howtos.imagine.step_imagineLeftRight"
      }),
      image: 'imagineLeftRight'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move Up-Down",
        id: "gui.howtos.imagine.step_imagineUpDown"
      }),
      image: 'imagineUpDown'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Change Costumes",
        id: "gui.howtos.imagine.step_imagineChangeCostumes"
      }),
      image: 'imagineChangeCostumes'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Glide to a Point",
        id: "gui.howtos.imagine.step_imagineGlideToPoint"
      }),
      image: 'imagineGlideToPoint'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Grow and Shrink",
        id: "gui.howtos.imagine.step_imagineGrowShrink"
      }),
      image: 'imagineGrowShrink'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose Another Backdrop",
        id: "gui.howtos.imagine.step_imagineChooseAnotherBackdrop"
      }),
      image: 'imagineChooseAnotherBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Switch Backdrops",
        id: "gui.howtos.imagine.step_imagineSwitchBackdrops"
      }),
      image: 'imagineSwitchBackdrops'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Sound",
        id: "gui.howtos.imagine.step_imagineRecordASound"
      }),
      image: 'imagineRecordASound'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose Your Sound",
        id: "gui.howtos.imagine.step_imagineChooseSound"
      }),
      image: 'imagineChooseSound'
    }, {
      deckIds: ['hide-and-show', 'Chase-Game']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['imagine']
  },
  'add-effects': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Add Effects",
      id: "gui.howtos.add-effects.name"
    }),
    tags: ['animation', 'art', 'games', 'stories', '8-bit', 'brightness', 'ghost', 'transparency', 'opacity', 'fx', 'color', 'fisheye', 'whirl', 'twist', 'pixelate', 'mosaic', '8bit'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.intermediate,
    img: _thumbnails_add_effects_jpg__WEBPACK_IMPORTED_MODULE_25__,
    steps: [{
      video: 'add-effects'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add Effects",
        id: "gui.howtos.videosens.step_addEffects"
      }),
      image: 'addEffects'
    }, {
      deckIds: ['add-a-backdrop', 'code-cartoon']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['add-effects']
  },
  'make-it-fly': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Make it Fly",
      id: "gui.howtos.make-it-fly.name"
    }),
    tags: ['game', 'fly', 'how', 'can', 'animation'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.intermediate,
    img: _thumbnails_make_it_fly_jpg__WEBPACK_IMPORTED_MODULE_14__,
    steps: [{
      video: 'zbtdx2dem9'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose a Sky Background",
        id: "gui.howtos.fly.step_stepflyChooseBackdrop"
      }),
      image: 'flyChooseBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose a Character",
        id: "gui.howtos.add-a-move-block.step_stepflyChooseCharacter"
      }),
      image: 'flyChooseCharacter'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Say Something",
        id: "gui.howtos.fly.step_stepflySaySomething"
      }),
      image: 'flySaySomething'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move With Arrow Keys",
        id: "gui.howtos.add-a-move-block.step_stepflyMoveArrows"
      }),
      image: 'flyMoveArrows'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose an Object to Collect",
        id: "gui.howtos.fly.step_stepflyChooseObject"
      }),
      image: 'flyChooseObject'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Make the Object Move",
        id: "gui.howtos.add-a-move-block.step_stepflyFlyingObject"
      }),
      image: 'flyFlyingObject'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Select Your Character",
        id: "gui.howtos.add-a-move-block.step_stepflySelectFlyingSprite"
      }),
      image: 'flySelectFlyingSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Score",
        id: "gui.howtos.add-a-move-block.step_stepflyAddScore"
      }),
      image: 'flyAddScore'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Keep Score",
        id: "gui.howtos.add-a-move-block.step_stepflyKeepScore"
      }),
      image: 'flyKeepScore'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add Scenery",
        id: "gui.howtos.add-a-move-block.step_stepflyAddScenery"
      }),
      image: 'flyAddScenery'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move the Scenery",
        id: "gui.howtos.add-a-move-block.step_stepflyMoveScenery"
      }),
      image: 'flyMoveScenery'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Next Costume",
        id: "gui.howtos.add-a-move-block.step_stepflySwitchLooks"
      }),
      image: 'flySwitchLooks'
    }, {
      deckIds: ['change-size', 'spin-video']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['make-it-fly']
  },
  'Make-Music': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Make Music",
      id: "gui.howtos.make-music.name"
    }),
    img: _thumbnails_make_music_jpg__WEBPACK_IMPORTED_MODULE_8__,
    tags: ['music', 'sound', 'instrument', 'play', 'song', 'band'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.intermediate,
    steps: [{
      video: 'Make-Music'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Pick an Instrument Sprite ",
        id: "gui.howtos.Make-Music.step_PickInstrument"
      }),
      image: 'musicPickInstrument'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Play Sound When Clicked",
        id: "gui.howtos.Make-Music.step_PlaySoundClick"
      }),
      image: 'musicPlaySound'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Create a Song",
        id: "gui.howtos.Make-Music.step_MakeSong"
      }),
      image: 'musicMakeSong'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose a Drum & Make a Beat",
        id: "gui.howtos.make-music.step_MakeBeat"
      }),
      image: 'musicMakeBeat'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose the Microphone Sprite & Surprise Beatbox",
        id: "gui.howtos.make-music.step_MakeBeatBox"
      }),
      image: 'musicMakeBeatbox'
    }, {
      deckIds: ['add-a-backdrop', 'add-sprite']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['Make-Music']
  },
  'pong': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Pong Game",
      id: "gui.howtos.pong"
    }),
    tags: ['pong', 'game'],
    img: _thumbnails_pong_jpg__WEBPACK_IMPORTED_MODULE_15__,
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.prompts,
    steps: [{
      video: 'pong-game'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Backdrop",
        id: "gui.howtos.pong.step_pongAddBackdrop"
      }),
      image: 'pongAddBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Ball Sprite",
        id: "gui.howtos.pong.step_pongAddBallSprite"
      }),
      image: 'pongAddBallSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Bounce Around",
        id: "gui.howtos.pong.step_pongBounceAround"
      }),
      image: 'pongBounceAround'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Paddle",
        id: "gui.howtos.pong.step_pongAddPaddle"
      }),
      image: 'pongAddPaddle'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move the Paddle",
        id: "gui.howtos.pong.step_pongMoveThePaddle"
      }),
      image: 'pongMoveThePaddle'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Select the Ball Sprite",
        id: "gui.howtos.pong.step_pongSelectBallSprite"
      }),
      image: 'pongSelectBallSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add Code to Bounce the Ball Off the Paddle",
        id: "gui.howtos.pong.step_pongAddMoreCodeToBall"
      }),
      image: 'pongAddMoreCodeToBall'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Score",
        id: "gui.howtos.pong.step_pongAddAScore"
      }),
      image: 'pongAddAScore'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose 'Score' from the Menu",
        id: "gui.howtos.pong.step_pongChooseScoreFromMenu"
      }),
      image: 'pongChooseScoreFromMenu'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Insert the 'Change Score' Block",
        id: "gui.howtos.pong.step_pongInsertChangeScoreBlock"
      }),
      image: 'pongInsertChangeScoreBlock'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Reset Score",
        id: "gui.howtos.pong.step_pongResetScore"
      }),
      image: 'pongResetScore'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add the Line Sprite",
        id: "gui.howtos.pong.step_pongAddLineSprite"
      }),
      image: 'pongAddLineSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Game Over",
        id: "gui.howtos.pong.step_pongGameOver"
      }),
      image: 'pongGameOver'
    }, {
      deckIds: ['add-effects', 'Video-Sensing']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['pong']
  },
  'Make-A-Game': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Make a Clicker Game",
      id: "gui.howtos.make-a-game.name"
    }),
    img: _thumbnails_pop_game_jpg__WEBPACK_IMPORTED_MODULE_10__,
    tags: ['games', 'click', 'clicked', 'score'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.prompts,
    steps: [{
      video: 'Make-A-Game'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Pick A Sprite",
        id: "gui.howtos.Make-A-Game.step_GamePickSprite"
      }),
      image: 'popGamePickSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Play Sound When Clicked",
        id: "gui.howtos.make-a-game.step_GamePlaySound"
      }),
      image: 'popGamePlaySound'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Create Score Variable",
        id: "gui.howtos.make-a-game.step_GameAddScore"
      }),
      image: 'popGameAddScore'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "When Clicked Increase Score",
        id: "gui.howtos.make-a-game.step_GameChangeScore"
      }),
      image: 'popGameChangeScore'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Go to a random position",
        id: "gui.howtos.make-a-game.step_Random"
      }),
      image: 'popGameRandomPosition'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Change Color",
        id: "gui.howtos.make-music.step_GameChangeColor"
      }),
      image: 'popGameChangeColor'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Reset Score",
        id: "gui.howtos.make-music.step_ResetScore"
      }),
      image: 'popGameResetScore'
    }, {
      deckIds: ['add-a-backdrop', 'move-around-with-arrow-keys']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['Make-A-Game']
  },
  'Chase-Game': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Make a Chase Game",
      id: "gui.howtos.make-a-chase-game.name"
    }),
    img: _thumbnails_chase_game_jpg__WEBPACK_IMPORTED_MODULE_9__,
    tags: ['games', 'arrow', 'keyboard', 'score'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.prompts,
    steps: [{
      video: 'Chase-Game'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Backdrop",
        id: "gui.howtos.Chase-Game.step_BG"
      }),
      image: 'chaseGameAddBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Sprite",
        id: "gui.howtos.chase-game.step_AddOcto"
      }),
      image: 'chaseGameAddSprite1'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move Right & Left With Arrow Keys",
        id: "gui.howtos.make-music.step_LeftRight"
      }),
      image: 'chaseGameRightLeft'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move Up & Down With Arrow Keys",
        id: "gui.howtos.Chase-Game.step_UpDown"
      }),
      image: 'chaseGameUpDown'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add Another Sprite",
        id: "gui.howtos.Chase-Game.step_AddStar"
      }),
      image: 'chaseGameAddSprite2'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move Randomly",
        id: "gui.howtos.Chase-Game.step_MoveRandom"
      }),
      image: 'chaseGameMoveRandomly'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "In Octopus Sprite, When Touching Play Sound",
        id: "gui.howtos.Chase-Game.step_WhenTouch"
      }),
      image: 'chaseGamePlaySound'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Create Score Variable",
        id: "gui.howtos.Chase-Game.step_ScoreVariable"
      }),
      image: 'chaseGameAddVariable'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "In Octopus Sprite, When Touching Add Score",
        id: "gui.howtos.Chase-Game.ScoreWhenTouch"
      }),
      image: 'chaseGameChangeScore'
    }, {
      deckIds: ['add-effects', 'move-around-with-arrow-keys']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['Chase-Game']
  },
  'code-cartoon': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Code a Cartoon",
      id: "gui.howtos.code-cartoon"
    }),
    tags: ['code-cartoon'],
    requiredProjectId: '331474033',
    img: _thumbnails_code_a_cartoon_jpg__WEBPACK_IMPORTED_MODULE_17__,
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.prompts,
    steps: [{
      video: 'code-cartoon'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Say Something When You Click the Green Flag",
        id: "gui.howtos.code-cartoon.step_codeCartoonSaySomething"
      }),
      image: 'codeCartoonSaySomething'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Animate a Character When You Click It",
        id: "gui.howtos.code-cartoon.step_codeCartoonAnimate"
      }),
      image: 'codeCartoonAnimate'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Select a Different Character",
        id: "gui.howtos.code-cartoon.step_codeCartoonSelectDifferentCharacter"
      }),
      image: 'codeCartoonSelectDifferentCharacter'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Use a Minus Sign to Get Smaller",
        id: "gui.howtos.code-cartoon.step_codeCartoonUseMinusSign"
      }),
      image: 'codeCartoonUseMinusSign'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Make a Character Grow and Shrink",
        id: "gui.howtos.code-cartoon.step_codeCartoonGrowShrink"
      }),
      image: 'codeCartoonGrowShrink'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Select a Different Character",
        id: "gui.howtos.code-cartoon.step_codeCartoonSelectDifferentCharacter2"
      }),
      image: 'codeCartoonSelectDifferentCharacter2'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Jump Up and Down",
        id: "gui.howtos.code-cartoon.step_codeCartoonJump"
      }),
      image: 'codeCartoonJump'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Click a Character to Change Scenes",
        id: "gui.howtos.code-cartoon.step_codeCartoonChangeScenes"
      }),
      image: 'codeCartoonChangeScenes'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Glide Around",
        id: "gui.howtos.code-cartoon.step_codeCartoonGlideAround"
      }),
      image: 'codeCartoonGlideAround'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Change Costumes",
        id: "gui.howtos.code-cartoon.step_codeCartoonChangeCostumes"
      }),
      image: 'codeCartoonChangeCostumes'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose More Characters to Add to Your Cartoon",
        id: "gui.howtos.code-cartoon.step_codeCartoonChooseMoreCharacters"
      }),
      image: 'codeCartoonChooseMoreCharacters'
    }, {
      deckIds: ['Chase-Game', 'Tell-A-Story']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['code-cartoon']
  },
  'cartoon-network': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Animate an Adventure Game",
      id: "gui.howtos.cartoon-network"
    }),
    requiredProjectId: '249143200',
    img: _thumbnails_cartoon_network_jpg__WEBPACK_IMPORTED_MODULE_5__,
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.prompts,
    steps: [{
      video: 'uz5oz5h9yg',
      trackingPixel: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
        src: "https://code.org/api/hour/begin_scratch_adventure.png"
      })
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose a Character to Show",
        id: "gui.howtos.cartoon-network.step_CNcharacter"
      }),
      image: 'cnShowCharacter'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Say Something",
        id: "gui.howtos.cartoon-network.step_CNsay"
      }),
      image: 'cnSay'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Glide Around",
        id: "gui.howtos.cartoon-network.step_CNglide"
      }),
      image: 'cnGlide'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: " Choose an Object to Chase ",
        id: "gui.howtos.cartoon-network.step_CNpicksprite"
      }),
      image: 'cnPickSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Collect Objects",
        id: "gui.howtos.cartoon-network.step_CNcollect"
      }),
      image: 'cnCollect'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Make a Score Variable",
        id: "gui.howtos.cartoon-network.step_CNvariable"
      }),
      image: 'cnVariable'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Keep Score",
        id: "gui.howtos.cartoon-network.step_CNscore"
      }),
      image: 'cnScore'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Level Up: Change Backdrop",
        id: "gui.howtos.cartoon-network.step_CNbackdrop"
      }),
      image: 'cnBackdrop'
    }, {
      video: '6o76f5ivo1'
    }, {
      deckIds: ['switch-costume', 'add-effects']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['cartoon-network']
  },
  'Video-Sensing': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Video Sensing",
      id: "gui.howtos.videosens.name"
    }),
    img: _thumbnails_video_sensing_jpg__WEBPACK_IMPORTED_MODULE_13__,
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.intermediate,
    steps: [{
      video: '3pd1z110d6'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add Extension",
        id: "gui.howtos.videosens.step_addextension"
      }),
      image: 'videoAddExtension'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Pet the Cat",
        id: "gui.howtos.videosens.step_pet"
      }),
      image: 'videoPet'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Animate",
        id: "gui.howtos.videosens.step_animate"
      }),
      image: 'videoAnimate'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Pop a Balloon",
        id: "gui.howtos.videosens.step_pop"
      }),
      image: 'videoPop'
    }, {
      deckIds: ['Make-Music', 'add-effects']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['Video-Sensing']
  },
  'talking': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Talking Tales",
      id: "gui.howtos.talking"
    }),
    tags: ['talking'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.intermediate,
    img: _thumbnails_talking_png__WEBPACK_IMPORTED_MODULE_18__,
    steps: [{
      video: 'talking'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Click to Add the Text-to-Speech Blocks",
        id: "gui.howtos.talking.step_talesAddExtension"
      }),
      image: 'talesAddExtension'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose a Sprite",
        id: "gui.howtos.talking.step_talesChooseSprite"
      }),
      image: 'talesChooseSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Make a Character Speak",
        id: "gui.howtos.talking.step_talesSaySomething"
      }),
      image: 'talesSaySomething'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose a Backdrop",
        id: "gui.howtos.talking.step_talesChooseBackdrop"
      }),
      image: 'talesChooseBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Click a Character to Go to the Next Backdrop",
        id: "gui.howtos.talking.step_talesSwitchBackdrop"
      }),
      image: 'talesSwitchBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose Another Sprite",
        id: "gui.howtos.talking.step_talesChooseAnotherSprite"
      }),
      image: 'talesChooseAnotherSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move Around",
        id: "gui.howtos.talking.step_talesMoveAround"
      }),
      image: 'talesMoveAround'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose Another Backdrop",
        id: "gui.howtos.talking.step_talesChooseAnotherBackdrop"
      }),
      image: 'talesChooseAnotherBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Animate Talking",
        id: "gui.howtos.talking.step_talesAnimateTalking"
      }),
      image: 'talesAnimateTalking'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose Another Backdrop",
        id: "gui.howtos.talking.step_talesChooseThirdBackdrop"
      }),
      image: 'talesChooseThirdBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose a Song to Dance To",
        id: "gui.howtos.talking.step_talesChooseSound"
      }),
      image: 'talesChooseSound'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Dance Moves",
        id: "gui.howtos.talking.step_talesDanceMoves"
      }),
      image: 'talesDanceMoves'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Get the Ask and Answer Blocks from the Sensing Category",
        id: "gui.howtos.talking.step_talesAskAnswer"
      }),
      image: 'talesAskAnswer'
    }, {
      deckIds: ['Tell-A-Story', 'Animate-A-Character']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['talking']
  },
  'add-sprite': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Add a Sprite",
      id: "gui.howtos.add-sprite.name"
    }),
    img: _thumbnails_add_sprite_jpg__WEBPACK_IMPORTED_MODULE_6__,
    tags: ['art', 'games', 'stories', 'character'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.gettingStarted,
    steps: [{
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Sprite",
        id: "gui.howtos.add-sprite.step_addSprite"
      }),
      image: 'addSprite'
    }, {
      deckIds: ['add-a-backdrop', 'switch-costume']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['add-sprite']
  },
  'add-a-backdrop': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Add a Backdrop",
      id: "gui.howtos.add-a-backdrop.name"
    }),
    img: _thumbnails_add_backdrop_jpg__WEBPACK_IMPORTED_MODULE_24__,
    tags: ['art', 'games', 'stories', 'background'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.gettingStarted,
    steps: [{
      video: 'add-a-backdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Backdrop",
        id: "gui.howtos.add-a-backdrop.step_addBackdrop"
      }),
      image: 'addBackdrop'
    }, {
      deckIds: ['change-size', 'switch-costume']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['add-a-backdrop']
  },
  'move-around-with-arrow-keys': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Use Arrow Keys",
      id: "gui.howtos.move-around-with-arrow-keys.name"
    }),
    img: _thumbnails_move_arrow_keys_jpg__WEBPACK_IMPORTED_MODULE_26__,
    tags: ['games', 'keyboard'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.basics,
    steps: [{
      video: 'move-around-with-arrow-keys'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move Left and Right",
        id: "gui.howtos.add-a-backdrop.step_moveArrowKeysLeftRight"
      }),
      image: 'moveArrowKeysLeftRight'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move Up and Down",
        id: "gui.howtos.add-a-backdrop.step_moveArrowKeysUpDown"
      }),
      image: 'moveArrowKeysUpDown'
    }, {
      deckIds: ['make-it-fly', 'switch-costume']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['move-around-with-arrow-keys']
  },
  'change-size': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Change Size",
      id: "gui.howtos.change-size.name"
    }),
    img: _thumbnails_change_size_jpg__WEBPACK_IMPORTED_MODULE_21__,
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.basics,
    scale: ['art', 'animation', 'scale'],
    steps: [{
      video: 'change-size'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Change Size",
        id: "gui.howtos.change-size.step_changeSize"
      }),
      image: 'changeSize'
    }, {
      deckIds: ['glide-around', 'spin-video']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['change-size']
  },
  'glide-around': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Glide Around",
      id: "gui.howtos.glide-around.name"
    }),
    img: _thumbnails_glide_around_jpg__WEBPACK_IMPORTED_MODULE_20__,
    tags: ['animation', 'stories', 'music', 'instrument', 'play', 'song', 'band'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.basics,
    steps: [{
      video: 'glide-around'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Glide Around",
        id: "gui.howtos.change-size.step_glideAroundBackAndForth"
      }),
      image: 'glideAroundBackAndForth'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Glide to a Point",
        id: "gui.howtos.change-size.step_glideAroundPoint"
      }),
      image: 'glideAroundPoint'
    }, {
      deckIds: ['Tell-A-Story', 'switch-costume']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['glide-around']
  },
  'spin-video': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Make It Spin",
      id: "gui.howtos.spin-video.name"
    }),
    img: _thumbnails_spin_jpg__WEBPACK_IMPORTED_MODULE_27__,
    tags: ['animation', 'rotate', 'rotation'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.basics,
    steps: [{
      video: 'spin-video'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Turn",
        id: "gui.howtos.change-size.step_spinTurn"
      }),
      image: 'spinTurn'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Set Direction",
        id: "gui.howtos.change-size.step_spinPointInDirection"
      }),
      image: 'spinPointInDirection'
    }, {
      deckIds: ['add-a-backdrop', 'switch-costume']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['spin-video']
  },
  'record-a-sound': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Record a Sound",
      id: "gui.howtos.record-a-sound.name"
    }),
    tags: ['music', 'games', 'stories'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.basics,
    img: _thumbnails_record_a_sound_jpg__WEBPACK_IMPORTED_MODULE_19__,
    steps: [{
      video: 'record-a-sound'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Click on the 'Sounds' Tab",
        id: "gui.howtos.change-size.step_recordASoundSoundsTab"
      }),
      image: 'recordASoundSoundsTab'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Click 'Record'",
        id: "gui.howtos.change-size.step_recordASoundClickRecord"
      }),
      image: 'recordASoundClickRecord'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Press the Record Button",
        id: "gui.howtos.change-size.step_recordASoundPressRecordButton"
      }),
      image: 'recordASoundPressRecordButton'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose Your Sound",
        id: "gui.howtos.change-size.step_recordASoundChooseSound"
      }),
      image: 'recordASoundChooseSound'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Play Your Sound",
        id: "gui.howtos.change-size.step_recordASoundPlayYourSound"
      }),
      image: 'recordASoundPlayYourSound'
    }, {
      deckIds: ['Make-Music', 'switch-costume']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['record-a-sound']
  },
  'hide-and-show': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Hide and Show",
      id: "gui.howtos.hide-and-show.name"
    }),
    img: _thumbnails_hide_and_show_jpg__WEBPACK_IMPORTED_MODULE_23__,
    tags: ['stories', 'appear', 'disappear'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.basics,
    steps: [{
      video: 'hide-and-show'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Hide and Show",
        id: "gui.howtos.change-size.step_hideAndShow"
      }),
      image: 'hideAndShow'
    }, {
      deckIds: ['add-a-backdrop', 'switch-costume']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['hide-and-show']
  },
  'switch-costume': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Animate a Sprite",
      id: "gui.howtos.switch-costume.name"
    }),
    img: _thumbnails_animate_sprite_jpg__WEBPACK_IMPORTED_MODULE_22__,
    tags: ['animation', 'art', 'games', 'stories', 'paint', 'edit', 'change', 'character', 'sprite'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.gettingStarted,
    steps: [{
      video: 'switch-costume'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Animate a Sprite",
        id: "gui.howtos.change-size.step_switchCostumes"
      }),
      image: 'switchCostumes'
    }, {
      deckIds: ['imagine', 'add-effects']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['switch-costume']
  },
  'wedo2-getting-started': {
    steps: [{
      video: '4im7iizv47'
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['wedo2-getting-started'],
    hidden: true
  },
  'ev3-getting-started': {
    steps: [{
      video: 'qgu78c5y7d'
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['ev3-getting-started'],
    hidden: true
  },
  'whats-new': {
    steps: [{
      video: 'mtqymxg0qq'
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['whats-new'],
    hidden: true
  }
});

/***/ }),

/***/ "./src/lib/libraries/decks/translate-image.js":
/*!****************************************************!*\
  !*** ./src/lib/libraries/decks/translate-image.js ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   loadImageData: () => (/* binding */ loadImageData),
/* harmony export */   translateImage: () => (/* binding */ translateImage)
/* harmony export */ });
/* harmony import */ var _en_steps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./en-steps.js */ "./src/lib/libraries/decks/en-steps.js");
/**
 * @fileoverview
 * Utility functions for handling tutorial images in multiple languages
 */


let savedImages = {};
let savedLocale = '';
const loadSpanish = () => __webpack_require__.e(/*! import() | es-steps */ "es-steps").then(__webpack_require__.bind(__webpack_require__, /*! ./es-steps.js */ "./src/lib/libraries/decks/es-steps.js")).then(_ref => {
  let {
    esImages: imageData
  } = _ref;
  return imageData;
});
const loadSimplifiedChinese = () => __webpack_require__.e(/*! import() | zh_CN-steps */ "zh_CN-steps").then(__webpack_require__.bind(__webpack_require__, /*! ./zh_CN-steps.js */ "./src/lib/libraries/decks/zh_CN-steps.js")).then(_ref2 => {
  let {
    zhCnImages: imageData
  } = _ref2;
  return imageData;
});
const loadTraditionalChinese = () => __webpack_require__.e(/*! import() | zh_TW-steps */ "zh_TW-steps").then(__webpack_require__.bind(__webpack_require__, /*! ./zh_TW-steps.js */ "./src/lib/libraries/decks/zh_TW-steps.js")).then(_ref3 => {
  let {
    zhTwImages: imageData
  } = _ref3;
  return imageData;
});
const loadTurkish = () => __webpack_require__.e(/*! import() | tr-steps */ "tr-steps").then(__webpack_require__.bind(__webpack_require__, /*! ./tr-steps.js */ "./src/lib/libraries/decks/tr-steps.js")).then(_ref4 => {
  let {
    trImages: imageData
  } = _ref4;
  return imageData;
});
const loadFrench = () => __webpack_require__.e(/*! import() | fr-steps */ "fr-steps").then(__webpack_require__.bind(__webpack_require__, /*! ./fr-steps.js */ "./src/lib/libraries/decks/fr-steps.js")).then(_ref5 => {
  let {
    frImages: imageData
  } = _ref5;
  return imageData;
});
const loadPortugueseBrazilian = () => __webpack_require__.e(/*! import() | pt_BR-steps */ "pt_BR-steps").then(__webpack_require__.bind(__webpack_require__, /*! ./pt_BR-steps.js */ "./src/lib/libraries/decks/pt_BR-steps.js")).then(_ref6 => {
  let {
    ptBrImages: imageData
  } = _ref6;
  return imageData;
});
const loadArabic = () => __webpack_require__.e(/*! import() | ar-steps */ "ar-steps").then(__webpack_require__.bind(__webpack_require__, /*! ./ar-steps.js */ "./src/lib/libraries/decks/ar-steps.js")).then(_ref7 => {
  let {
    arImages: imageData
  } = _ref7;
  return imageData;
});
const loadAmharic = () => __webpack_require__.e(/*! import() | am-steps */ "am-steps").then(__webpack_require__.bind(__webpack_require__, /*! ./am-steps.js */ "./src/lib/libraries/decks/am-steps.js")).then(_ref8 => {
  let {
    amImages: imageData
  } = _ref8;
  return imageData;
});
const loadKiswahili = () => __webpack_require__.e(/*! import() | sw-steps */ "sw-steps").then(__webpack_require__.bind(__webpack_require__, /*! ./sw-steps.js */ "./src/lib/libraries/decks/sw-steps.js")).then(_ref9 => {
  let {
    swImages: imageData
  } = _ref9;
  return imageData;
});
const loadIsiZulu = () => __webpack_require__.e(/*! import() | zu-steps */ "zu-steps").then(__webpack_require__.bind(__webpack_require__, /*! ./zu-steps.js */ "./src/lib/libraries/decks/zu-steps.js")).then(_ref10 => {
  let {
    zuImages: imageData
  } = _ref10;
  return imageData;
});
const loadUkrainian = () => __webpack_require__.e(/*! import() | uk-steps */ "uk-steps").then(__webpack_require__.bind(__webpack_require__, /*! ./uk-steps.js */ "./src/lib/libraries/decks/uk-steps.js")).then(_ref11 => {
  let {
    ukImages: imageData
  } = _ref11;
  return imageData;
});
const loadJapanese = () => __webpack_require__.e(/*! import() | ja-steps */ "ja-steps").then(__webpack_require__.bind(__webpack_require__, /*! ./ja-steps.js */ "./src/lib/libraries/decks/ja-steps.js")).then(_ref12 => {
  let {
    jaImages: imageData
  } = _ref12;
  return imageData;
});
const translations = {
  'es': () => loadSpanish(),
  'es-419': () => loadSpanish(),
  'zh-cn': () => loadSimplifiedChinese(),
  'zh-tw': () => loadTraditionalChinese(),
  'tr': () => loadTurkish(),
  'fr': () => loadFrench(),
  'pt-br': () => loadPortugueseBrazilian(),
  'pt': () => loadPortugueseBrazilian(),
  'ar': () => loadArabic(),
  'am': () => loadAmharic(),
  'sw': () => loadKiswahili(),
  'zu': () => loadIsiZulu(),
  'uk': () => loadUkrainian(),
  'ja': () => loadJapanese(),
  'ja-Hira': () => loadJapanese()
};
const loadImageData = locale => {
  if (Object.prototype.hasOwnProperty.call(translations, locale)) {
    translations[locale]().then(newImages => {
      savedImages = newImages;
      savedLocale = locale;
    });
  }
};

/**
 * Return image data for tutorials based on locale (default: en)
 * @param {string} imageId key in the images object, or id string.
 * @param {string} locale requested locale
 * @return {string} image
 */
const translateImage = (imageId, locale) => {
  if (locale !== savedLocale || !Object.prototype.hasOwnProperty.call(savedImages, imageId)) {
    return _en_steps_js__WEBPACK_IMPORTED_MODULE_0__.enImages[imageId];
  }
  return savedImages[imageId];
};


/***/ }),

/***/ "./src/lib/libraries/decks/translate-video.js":
/*!****************************************************!*\
  !*** ./src/lib/libraries/decks/translate-video.js ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   translateVideo: () => (/* binding */ translateVideo)
/* harmony export */ });
/**
 * @fileoverview
 * Utility function to look up whether a translated video exists for a locale.
 */

// TODO: ja-Hira are copies of ja, replace with real ja-Hira when available.
const videos = {
  'intro-move-sayhello': {
    'en': 'rpjvs3v9gj',
    'it': '2im6c1f9kn',
    'pt': 'ngdfp8xg4x',
    'pt-br': 'ngdfp8xg4x',
    'ja': 'v2c2f3y2sc',
    'ja-Hira': 'v2c2f3y2sc',
    'es': 'htk2m9o65l',
    'es-419': 'htk2m9o65l',
    'sw': 'fd4bn2nli5',
    'fr': 'dt015ouls8',
    'am': 'e06wlsebqy',
    'zu': 'st2x0emdx7',
    'uk': '1ith4m4f8u',
    'ar': 's53zuo93o7',
    'ca': '4tb26s73x7',
    'zh-cn': '9i01bspmyx',
    'zh-tw': 'hr374tlx9t',
    'da': 'z9bns5dgiy',
    'nl': '9wleha9s1e',
    'de': '9lljmutx8m',
    'ht': '7pyjz25tvf',
    'he': '5rusa2qb6q',
    'id': 'zpzl7nqcyf',
    'km': 'zhq0596ewo',
    'ko': '9u7cr4pwsc',
    'ku': 'jzwwqih2im',
    'fa': 'c15wlv18tt',
    'pl': 'ijhn36nicy',
    'ru': '437odiewml',
    'th': 'zy7suscqn2',
    'tr': 'p3g8ek3cuh',
    'vi': 'fetjky76s4'
  },
  'intro-getting-started-ASL': {
    en: 'i2g46ikddf'
  },
  'animate-a-name': {
    'en': 'pyur30ho05',
    'ar': 'bz5vgtroxs',
    'fr': 'lwb0ro4oly',
    'it': 'c8zcrk6w09',
    'pt': 't49tfrukyf',
    'pt-br': 't49tfrukyf',
    'ja': 'xrmgno02th',
    'ja-Hira': 'xrmgno02th'
  },
  'Make-Music': {
    'en': 'ir0j8ljsgm',
    'ar': 'gqlmfqx1g4',
    'fr': 't4dw6fn2an',
    'it': '8nm1v1m9zx',
    'pt': '9v4zl8504z',
    'pt-br': '9v4zl8504z',
    'ja': 'iybhyobckr',
    'ja-Hira': 'iybhyobckr'
  },
  'Make-A-Game': {
    'en': '5rp47ys13g',
    'ar': 'dx5pqpaqsy',
    'fr': 'pntfdyyqqk',
    'it': 'vrs1e38944',
    'pt': 'rjst5ng61s',
    'pt-br': 'rjst5ng61s',
    'ja': 'h4q2ea3ojw',
    'ja-Hira': 'h4q2ea3ojw'
  },
  'Chase-Game': {
    'en': 'kusyx9thl5',
    'ar': 'qapon34gsw',
    'fr': '0nszrbo4dt',
    'it': '899b2jmjlu',
    'pt': 'rw6kr9e37n',
    'pt-br': 'rw6kr9e37n',
    'ja': 'wr6ysk8s6d',
    'ja-Hira': 'wr6ysk8s6d'
  },
  'add-a-backdrop': {
    'en': 'nict6zdzlx',
    'ar': 'ompj13t33k',
    'fr': 'nwyngs74xw',
    'it': 'vrrfpm5grh',
    'pt': 'wq7sm038pq',
    'pt-br': 'wq7sm038pq',
    'ja': 'j382ohngg7',
    'ja-Hira': 'j382ohngg7'
  },
  'change-size': {
    'en': 'p8va85hh61',
    'ar': 'acceih3x6k',
    'fr': 'rrowyylh2i',
    'it': '1xb1jztsvr',
    'pt': '1ad1ip3ly7',
    'pt-br': '1ad1ip3ly7',
    'ja': 'uzkfi9uai0',
    'ja-Hira': 'uzkfi9uai0'
  },
  'glide-around': {
    'en': 'sh9j978rg8',
    'ar': '8c4b4jb2se',
    'fr': 'f73cjf5zzf',
    'it': 'nvdhpgiebe',
    'ja': 'jsat4vhu48',
    'ja-Hira': 'jsat4vhu48'
  },
  'record-a-sound': {
    'en': 'ulzl1fbzny',
    'ar': 'vx60cuwzo9',
    'fr': 'ep92lqlp7p',
    'it': 'ncr9lqk7bt',
    'pt': 'aavagpvh5w',
    'pt-br': 'aavagpvh5w',
    'ja': '5zmy6u614k',
    'ja-Hira': '5zmy6u614k'
  },
  'spin-video': {
    'en': '07fed5hhpv',
    'ar': '5hl1dq3byk',
    'fr': 'cqzi6cr872',
    'it': 'obmrphhobt',
    'pt': 'jxqksu6zcw',
    'pt-br': 'jxqksu6zcw',
    'ja': 'hjhc0a8r7j',
    'ja-Hira': 'hjhc0a8r7j'
  },
  'hide-and-show': {
    'en': 'g479ahobo9',
    'ar': 'r25otzahzi',
    'fr': 'o1h6llwd0e',
    'it': 'v0vbx3l5uk',
    'pt': 'ibtmwb58y8',
    'pt-br': 'ibtmwb58y8',
    'ja': 'ruynguvag5',
    'ja-Hira': 'ruynguvag5'
  },
  'switch-costume': {
    'en': '1ocp6a1ejn',
    'ar': '2tz31cmeaq',
    'fr': '2s9sagktio',
    'it': 'nty4xjtqcj',
    'pt': 'pnlmmv2hs7',
    'pt-br': 'pnlmmv2hs7',
    'ja': 'g3vluv0ms8',
    'ja-Hira': 'g3vluv0ms8'
  },
  'move-around-with-arrow-keys': {
    'en': 'yetrmk4iuu',
    'ar': '270xh1zb1s',
    'fr': '69tc5nvykx',
    'it': 'jse0g0uddw',
    'pt': 'erv6eff78p',
    'pt-br': 'erv6eff78p',
    'ja': 'fk34dcg5oz',
    'ja-Hira': 'fk34dcg5oz'
  },
  'add-effects': {
    'en': '3jvl8zgjo2',
    'ar': 'fp4y3aumie',
    'fr': 'nyutlj812e',
    'it': 'q3cjjyfju9',
    'pt': 'dz6jzpf7hm',
    'pt-br': 'dz6jzpf7hm',
    'ja': 'q7zq9vu0wb',
    'ja-Hira': 'q7zq9vu0wb'
  },
  'make-it-fly': {
    en: 'zbtdx2dem9'
  },
  'pong-game': {
    en: '8m48dv0ens'
  },
  'imagine': {
    en: '1ndh08yiso'
  },
  'code-cartoon': {
    en: 'fpfuky3x6g'
  },
  'talking': {
    en: 'j0208mq4qi'
  }
};

/**
 * Return a video identifier (on our video hosting service)
 * @param {string} videoId key in the videos object, or id string.
 * @param {string} locale locale to look up. If locale is not defined return the id for 'en' by default
 * @return {string} identifier for the video on our video hosting service.
 */
const translateVideo = (videoId, locale) => {
  // if the videoId is not recognized in the videos object, assume it's already a video id on wistia
  if (!Object.prototype.hasOwnProperty.call(videos, videoId)) return videoId;
  if (Object.prototype.hasOwnProperty.call(videos[videoId], locale)) {
    return videos[videoId][locale];
  }
  return videos[videoId].en;
};


/***/ }),

/***/ "./src/components/cards/icon--close.svg":
/*!**********************************************!*\
  !*** ./src/components/cards/icon--close.svg ***!
  \**********************************************/
/***/ ((module) => {

module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUzLjIgKDcyNjQzKSAtIGh0dHBzOi8vc2tldGNoYXBwLmNvbSAtLT4KICAgIDx0aXRsZT5FeHRlbnNpb25zL0Nvbm5lY3Rpb24vQ2xvc2U8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZGVmcz4KICAgICAgICA8cGF0aCBkPSJNMTUuNDY0OTM1LDE1LjQ2NzI5NyBDMTQuNzY0NDA1OSwxNi4xNzc3NzA1IDEzLjYxODU4NzcsMTYuMTc3NzcwNSAxMi45MDgxMTQyLDE1LjQ2NzI5NyBMOS45OTg4MTg5OSwxMi41NTgwMDE4IEw3LjA4ODQxODg1LDE1LjQ2NzI5NyBDNi4zODIzNjUwNiwxNi4xNzMzNTA4IDUuMjM3NjUxODcsMTYuMTczMzUwOCA0LjUzMTU5ODA3LDE1LjQ2NzI5NyBDNC4xNzkxMjM2NCwxNS4xMTQ4MjI2IDQuMDAwMTI0MDksMTQuNjQ4NTM5OCA0LjAwMDEyNDA5LDE0LjE4ODg4NjYgQzQuMDAwMTI0MDksMTMuNzI4MTI4NSA0LjE3OTEyMzY0LDEzLjI2Mjk1MDYgNC41MzE1OTgwNywxMi45MTA0NzYyIEw3LjQ0MDg5MzI4LDEwLjAwMTE4MSBMNC41MjcxNzgzMyw3LjA4NjM2MTEyIEM0LjE3MzU5ODk3LDYuNzMyNzgxNzYgMy45OTQ1OTk0MSw2LjI2NzYwMzkxIDQuMDAwMTI0MDksNS44MDI0MjYwNiBDNC4wMDAxMjQwOSw1LjM0MTY2Nzk1IDQuMTczNTk4OTcsNC44ODIwMTQ3NyA0LjUyNzE3ODMzLDQuNTI5NTQwMzQgQzUuMjMyMTI3MTksMy44MjM0ODY1NSA2LjM3Njg0MDM4LDMuODIzNDg2NTUgNy4wODM5OTkxMSw0LjUyOTU0MDM0IEw5Ljk5ODgxODk5LDcuNDQzMjU1MjkgTDEyLjkxMjUzMzksNC41Mjk1NDAzNCBDMTMuNjE4NTg3NywzLjgyMzQ4NjU1IDE0Ljc2NDQwNTksMy44MjM0ODY1NSAxNS40NzA0NTk3LDQuNTI5NTQwMzQgQzE2LjE3NjUxMzQsNS4yMzQ0ODkyIDE2LjE3NjUxMzQsNi4zODAzMDczMyAxNS40NzA0NTk3LDcuMDg2MzYxMTIgTDEyLjU1NDUzNDgsMTAuMDAxMTgxIEwxNS40NzA0NTk3LDEyLjkxNDg5NiBDMTYuMTc2NTEzNCwxMy42MjA5NDk3IDE2LjE3NjUxMzQsMTQuNzU1NzE4NSAxNS40NjQ5MzUsMTUuNDY3Mjk3IiBpZD0icGF0aC0xIj48L3BhdGg+CiAgICA8L2RlZnM+CiAgICA8ZyBpZD0iRXh0ZW5zaW9ucy9Db25uZWN0aW9uL0Nsb3NlIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8bWFzayBpZD0ibWFzay0yIiBmaWxsPSJ3aGl0ZSI+CiAgICAgICAgICAgIDx1c2UgeGxpbms6aHJlZj0iI3BhdGgtMSI+PC91c2U+CiAgICAgICAgPC9tYXNrPgogICAgICAgIDx1c2UgaWQ9ImNsb3NlIiBmaWxsPSIjRkZGRkZGIiB4bGluazpocmVmPSIjcGF0aC0xIj48L3VzZT4KICAgICAgICA8ZyBpZD0iV2hpdGUiIG1hc2s9InVybCgjbWFzay0yKSIgZmlsbD0iI0ZGRkZGRiI+CiAgICAgICAgICAgIDxyZWN0IGlkPSJDb2xvciIgeD0iMCIgeT0iMCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIj48L3JlY3Q+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4=";

/***/ }),

/***/ "./src/components/cards/icon--expand.svg":
/*!***********************************************!*\
  !*** ./src/components/cards/icon--expand.svg ***!
  \***********************************************/
/***/ ((module) => {

module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUzLjIgKDcyNjQzKSAtIGh0dHBzOi8vc2tldGNoYXBwLmNvbSAtLT4KICAgIDx0aXRsZT5UdXRvcmlhbHMvRXhwYW5kPC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGRlZnM+CiAgICAgICAgPHBhdGggZD0iTTQuNSwyIEwxNS41LDIgQzE2Ljg4MDcxMTksMiAxOCwzLjExOTI4ODEzIDE4LDQuNSBMMTgsNS41IEMxOCw1Ljc3NjE0MjM3IDE3Ljc3NjE0MjQsNiAxNy41LDYgTDIuNSw2IEMyLjIyMzg1NzYzLDYgMiw1Ljc3NjE0MjM3IDIsNS41IEwyLDQuNSBDMiwzLjExOTI4ODEzIDMuMTE5Mjg4MTMsMiA0LjUsMiBaIE0yLjUsNyBMMTcuNSw3IEMxNy43NzYxNDI0LDcgMTgsNy4yMjM4NTc2MyAxOCw3LjUgTDE4LDE1LjUgQzE4LDE2Ljg4MDcxMTkgMTYuODgwNzExOSwxOCAxNS41LDE4IEw0LjUsMTggQzMuMTE5Mjg4MTMsMTggMiwxNi44ODA3MTE5IDIsMTUuNSBMMiw3LjUgQzIsNy4yMjM4NTc2MyAyLjIyMzg1NzYzLDcgMi41LDcgWiBNOS42NTUwOTQ2NiwxNS4xNjM2MTQ2IEM5Ljc0NTQxNiwxNS4yNTMzNTY5IDkuODY3MDAyNDEsMTUuMzAzMTQ5NSA5Ljk5NzI3MzU3LDE1LjMwMzE0OTUgQzEwLjEyNzU0NDcsMTUuMzAzMTQ5NSAxMC4yNDkxMzExLDE1LjI1MzM1NjkgMTAuMzM5NDUyNSwxNS4xNjM2MTQ2IEwxMi4xNTc0NTg4LDEzLjM0NTYwODIgQzEyLjMwMDQ2NzYsMTMuMjAyNTk5NCAxMi4zNDE1NzU0LDEyLjk5OTM3NjQgMTIuMjY1NzI4NiwxMi44MTU4Mzg4IEMxMi4xODk4ODE5LDEyLjYzMzQ1OTIgMTIuMDEwOTc2MiwxMi41MTUzNDY3IDExLjgxMDA2OTEsMTIuNTE1MzQ2NyBMMTEuMTUwNjA3NSwxMi41MTUzNDY3IEwxMC43ODk5MDEyLDkuOTg4MDg2MjUgQzEwLjc0NjQ3NzUsOS42NDQ3NDkzOCAxMC40NzAzMDI2LDkuMzY1Njc5NjEgMTAuMTEyNDkxMiw5LjMwOTUxODI3IEMxMC4wNzgzMzEyLDkuMzA1NDY1MzkgMTAuMDQzNTkyMiw5LjMwMzE0OTQ2IDEwLjAwOTQzMjIsOS4zMDMxNDk0NiBDOS42MTI4Mjg5MSw5LjMwMzE0OTQ2IDkuMjc1ODYwODUsOS41OTc4NTE3NiA5LjIyNTQ4OTMzLDkuOTg1MTkxMzQgTDguODc0MDQ2NywxMi41MTUzNDY3IEw4LjE4NDQ3ODA0LDEyLjUxNTM0NjcgQzcuOTg1ODg2OSwxMi41MTUzNDY3IDcuODE0NTA3OTYsMTIuNjI2NTExNCA3LjczNjkyNDI1LDEyLjgwNjU3NTEgQzcuNjU4NzYxNTUsMTIuOTg2NjM4OCA3LjY5NjM5NTQ0LDEzLjE5NjIzMDYgNy44MzcwODgyOSwxMy4zNDU2MDgyIEw5LjY1NTA5NDY2LDE1LjE2MzYxNDYgWiIgaWQ9InBhdGgtMSI+PC9wYXRoPgogICAgPC9kZWZzPgogICAgPGcgaWQ9IlR1dG9yaWFscy9FeHBhbmQiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxtYXNrIGlkPSJtYXNrLTIiIGZpbGw9IndoaXRlIj4KICAgICAgICAgICAgPHVzZSB4bGluazpocmVmPSIjcGF0aC0xIj48L3VzZT4KICAgICAgICA8L21hc2s+CiAgICAgICAgPGcgaWQ9IkNvbWJpbmVkLVNoYXBlIiBmaWxsLXJ1bGU9Im5vbnplcm8iPjwvZz4KICAgICAgICA8ZyBpZD0iV2hpdGUiIG1hc2s9InVybCgjbWFzay0yKSIgZmlsbD0iI0ZGRkZGRiI+CiAgICAgICAgICAgIDxyZWN0IGlkPSJDb2xvciIgeD0iMCIgeT0iMCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIj48L3JlY3Q+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4=";

/***/ }),

/***/ "./src/components/cards/icon--next.svg":
/*!*********************************************!*\
  !*** ./src/components/cards/icon--next.svg ***!
  \*********************************************/
/***/ ((module) => {

module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDQ5LjIgKDUxMTYwKSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT5OZXh0PC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGRlZnM+PC9kZWZzPgogICAgPGcgaWQ9Ik5leHQiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxwYXRoIGQ9Ik0xMC4xNTc1OTIyLDE2Ljk5NDEwMyBDOS44NDY1MDAyMSwxNi45OTQxMDMgOS41NTYxNDc2OCwxNi44NzUxOTY3IDkuMzQwNDU3MjMsMTYuNjYwODg4OSBMNC45OTg5OTU1OSwxMi4zMTk0MjcyIEM0LjY2MzAxNjIzLDExLjk2MjcwODQgNC41NzMxNDUyMSwxMS40NjIxOTU5IDQuNzU5ODAwNDEsMTEuMDMyMTk3NyBDNC45NDUwNzI5OCwxMC42MDIxOTk0IDUuMzU0MzMxNzgsMTAuMzM2NzM0MiA1LjgyODU3NDI1LDEwLjMzNjczNDIgTDcuNDc1Mjg3ODgsMTAuMzM2NzM0MiBMOC4zMTQ1NDQ5Niw0LjI5NDYzNjMzIEM4LjQzNDgzMzg2LDMuMzY5NjU2MTMgOS4yMzk1MjUxNiwyLjY2NTg5NjkgMTAuMTg2NjI3NSwyLjY2NTg5NjkgQzEwLjI2ODIwMjcsMi42NjU4OTY5IDEwLjM1MTE2MDYsMi42NzE0Mjc0MiAxMC40MzI3MzU4LDIuNjgxMTA1ODQgQzExLjI4NzIwMTgsMi44MTUyMjEwNiAxMS45NDY3MTY4LDMuNDgxNjQ5MjQgMTIuMDUwNDE0Miw0LjMwMTU0OTQ4IEwxMi45MTE3OTM0LDEwLjMzNjczNDIgTDE0LjQ4NjYxMDIsMTAuMzM2NzM0MiBDMTQuOTY2MzgzMiwxMC4zMzY3MzQyIDE1LjM5MzYxNjIsMTAuNjE4NzkxIDE1LjU3NDc0MDgsMTEuMDU0MzE5OCBDMTUuNzU1ODY1NSwxMS40OTI2MTM4IDE1LjY1NzY5ODcsMTEuOTc3OTE3MyAxNS4zMTYxODg4LDEyLjMxOTQyNzIgTDEwLjk3NDcyNzIsMTYuNjYwODg4OSBDMTAuNzU5MDM2NywxNi44NzUxOTY3IDEwLjQ2ODY4NDIsMTYuOTk0MTAzIDEwLjE1NzU5MjIsMTYuOTk0MTAzIiBpZD0iRmlsbC0xIiBmaWxsPSIjRkZGRkZGIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMC4xNjQxMDMsIDkuODMwMDAwKSByb3RhdGUoLTkwLjAwMDAwMCkgdHJhbnNsYXRlKC0xMC4xNjQxMDMsIC05LjgzMDAwMCkgIj48L3BhdGg+CiAgICA8L2c+Cjwvc3ZnPg==";

/***/ }),

/***/ "./src/components/cards/icon--prev.svg":
/*!*********************************************!*\
  !*** ./src/components/cards/icon--prev.svg ***!
  \*********************************************/
/***/ ((module) => {

module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDQ5LjIgKDUxMTYwKSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT5QcmV2aW91czwvdGl0bGU+CiAgICA8ZGVzYz5DcmVhdGVkIHdpdGggU2tldGNoLjwvZGVzYz4KICAgIDxkZWZzPjwvZGVmcz4KICAgIDxnIGlkPSJQcmV2aW91cyIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPHBhdGggZD0iTTEwLjE1NzU5MjIsMTYuOTk0MTAzIEM5Ljg0NjUwMDIxLDE2Ljk5NDEwMyA5LjU1NjE0NzY4LDE2Ljg3NTE5NjcgOS4zNDA0NTcyMywxNi42NjA4ODg5IEw0Ljk5ODk5NTU5LDEyLjMxOTQyNzIgQzQuNjYzMDE2MjMsMTEuOTYyNzA4NCA0LjU3MzE0NTIxLDExLjQ2MjE5NTkgNC43NTk4MDA0MSwxMS4wMzIxOTc3IEM0Ljk0NTA3Mjk4LDEwLjYwMjE5OTQgNS4zNTQzMzE3OCwxMC4zMzY3MzQyIDUuODI4NTc0MjUsMTAuMzM2NzM0MiBMNy40NzUyODc4OCwxMC4zMzY3MzQyIEw4LjMxNDU0NDk2LDQuMjk0NjM2MzMgQzguNDM0ODMzODYsMy4zNjk2NTYxMyA5LjIzOTUyNTE2LDIuNjY1ODk2OSAxMC4xODY2Mjc1LDIuNjY1ODk2OSBDMTAuMjY4MjAyNywyLjY2NTg5NjkgMTAuMzUxMTYwNiwyLjY3MTQyNzQyIDEwLjQzMjczNTgsMi42ODExMDU4NCBDMTEuMjg3MjAxOCwyLjgxNTIyMTA2IDExLjk0NjcxNjgsMy40ODE2NDkyNCAxMi4wNTA0MTQyLDQuMzAxNTQ5NDggTDEyLjkxMTc5MzQsMTAuMzM2NzM0MiBMMTQuNDg2NjEwMiwxMC4zMzY3MzQyIEMxNC45NjYzODMyLDEwLjMzNjczNDIgMTUuMzkzNjE2MiwxMC42MTg3OTEgMTUuNTc0NzQwOCwxMS4wNTQzMTk4IEMxNS43NTU4NjU1LDExLjQ5MjYxMzggMTUuNjU3Njk4NywxMS45Nzc5MTczIDE1LjMxNjE4ODgsMTIuMzE5NDI3MiBMMTAuOTc0NzI3MiwxNi42NjA4ODg5IEMxMC43NTkwMzY3LDE2Ljg3NTE5NjcgMTAuNDY4Njg0MiwxNi45OTQxMDMgMTAuMTU3NTkyMiwxNi45OTQxMDMiIGlkPSJGaWxsLTEiIGZpbGw9IiNGRkZGRkYiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwLjE2NDEwMywgOS44MzAwMDApIHJvdGF0ZSgtMjcwLjAwMDAwMCkgdHJhbnNsYXRlKC0xMC4xNjQxMDMsIC05LjgzMDAwMCkgIj48L3BhdGg+CiAgICA8L2c+Cjwvc3ZnPg==";

/***/ }),

/***/ "./src/components/cards/icon--shrink.svg":
/*!***********************************************!*\
  !*** ./src/components/cards/icon--shrink.svg ***!
  \***********************************************/
/***/ ((module) => {

module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUzLjIgKDcyNjQzKSAtIGh0dHBzOi8vc2tldGNoYXBwLmNvbSAtLT4KICAgIDx0aXRsZT5UdXRvcmlhbHMvU2hpbms8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZGVmcz4KICAgICAgICA8cGF0aCBkPSJNMi41LDggQzIuMjIzODU3NjMsOCAyLDcuNzc2MTQyMzcgMiw3LjUgQzIsNy4yMjM4NTc2MyAyLjIyMzg1NzYzLDcgMi41LDcgTDMuNSw3IEMzLjc3NjE0MjM3LDcgNCw3LjIyMzg1NzYzIDQsNy41IEM0LDcuNzc2MTQyMzcgMy43NzYxNDIzNyw4IDMuNSw4IEwyLjUsOCBaIE01LjUsOCBDNS4yMjM4NTc2Myw4IDUsNy43NzYxNDIzNyA1LDcuNSBDNSw3LjIyMzg1NzYzIDUuMjIzODU3NjMsNyA1LjUsNyBMNi41LDcgQzYuNzc2MTQyMzcsNyA3LDcuMjIzODU3NjMgNyw3LjUgQzcsNy43NzYxNDIzNyA2Ljc3NjE0MjM3LDggNi41LDggTDUuNSw4IFogTTguNSw4IEM4LjIyMzg1NzYzLDggOCw3Ljc3NjE0MjM3IDgsNy41IEM4LDcuMjIzODU3NjMgOC4yMjM4NTc2Myw3IDguNSw3IEw5LjUsNyBDOS43NzYxNDIzNyw3IDEwLDcuMjIzODU3NjMgMTAsNy41IEMxMCw3Ljc3NjE0MjM3IDkuNzc2MTQyMzcsOCA5LjUsOCBMOC41LDggWiBNMTEuNSw4IEMxMS4yMjM4NTc2LDggMTEsNy43NzYxNDIzNyAxMSw3LjUgQzExLDcuMjIzODU3NjMgMTEuMjIzODU3Niw3IDExLjUsNyBMMTIuNSw3IEMxMi43NzYxNDI0LDcgMTMsNy4yMjM4NTc2MyAxMyw3LjUgQzEzLDcuNzc2MTQyMzcgMTIuNzc2MTQyNCw4IDEyLjUsOCBMMTEuNSw4IFogTTE0LjUsOCBDMTQuMjIzODU3Niw4IDE0LDcuNzc2MTQyMzcgMTQsNy41IEMxNCw3LjIyMzg1NzYzIDE0LjIyMzg1NzYsNyAxNC41LDcgTDE1LjUsNyBDMTUuNzc2MTQyNCw3IDE2LDcuMjIzODU3NjMgMTYsNy41IEMxNiw3Ljc3NjE0MjM3IDE1Ljc3NjE0MjQsOCAxNS41LDggTDE0LjUsOCBaIE0xNyw3LjUgQzE3LDcuMjIzODU3NjMgMTcuMjIzODU3Niw3IDE3LjUsNyBDMTcuNzc2MTQyNCw3IDE4LDcuMjIzODU3NjMgMTgsNy41IEwxOCw4LjUgQzE4LDguNzc2MTQyMzcgMTcuNzc2MTQyNCw5IDE3LjUsOSBDMTcuMjIzODU3Niw5IDE3LDguNzc2MTQyMzcgMTcsOC41IEwxNyw3LjUgWiBNMTcsMTAuNSBDMTcsMTAuMjIzODU3NiAxNy4yMjM4NTc2LDEwIDE3LjUsMTAgQzE3Ljc3NjE0MjQsMTAgMTgsMTAuMjIzODU3NiAxOCwxMC41IEwxOCwxMS41IEMxOCwxMS43NzYxNDI0IDE3Ljc3NjE0MjQsMTIgMTcuNSwxMiBDMTcuMjIzODU3NiwxMiAxNywxMS43NzYxNDI0IDE3LDExLjUgTDE3LDEwLjUgWiBNMTcsMTMuNSBDMTcsMTMuMjIzODU3NiAxNy4yMjM4NTc2LDEzIDE3LjUsMTMgQzE3Ljc3NjE0MjQsMTMgMTgsMTMuMjIzODU3NiAxOCwxMy41IEwxOCwxNC41IEMxOCwxNC43NzYxNDI0IDE3Ljc3NjE0MjQsMTUgMTcuNSwxNSBDMTcuMjIzODU3NiwxNSAxNywxNC43NzYxNDI0IDE3LDE0LjUgTDE3LDEzLjUgWiBNMTYuODEzMDg4NCwxNi4yMjU4Nzg5IEMxNi45NDY5Nzc4LDE1Ljk4NDM2NjUgMTcuMjUxMzAxMSwxNS44OTcxMjA4IDE3LjQ5MjgxMzUsMTYuMDMxMDEwMiBDMTcuNzM0MzI1OSwxNi4xNjQ4OTk2IDE3LjgyMTU3MTYsMTYuNDY5MjIyOSAxNy42ODc2ODIyLDE2LjcxMDczNTMgQzE3LjQ4Mjc0MTYsMTcuMDgwNDExMyAxNy4xODY3MjM5LDE3LjM5Mjk0MjkgMTYuODI4OTcxNiwxNy42MTc4MTc4IEMxNi41OTUxOCwxNy43NjQ3NzM5IDE2LjI4NjUyMywxNy42OTQzNzk4IDE2LjEzOTU2NjksMTcuNDYwNTg4MiBDMTUuOTkyNjEwOCwxNy4yMjY3OTY2IDE2LjA2MzAwNDksMTYuOTE4MTM5NiAxNi4yOTY3OTY1LDE2Ljc3MTE4MzUgQzE2LjUxMTgyMzMsMTYuNjM2MDIyNSAxNi42OTAwMDMxLDE2LjQ0NzkwMjcgMTYuODEzMDg4NCwxNi4yMjU4Nzg5IFogTTE0LjU2MTQ2NzUsMTcgQzE0LjgzNzYwOTgsMTcgMTUuMDYxNDY3NSwxNy4yMjM4NTc2IDE1LjA2MTQ2NzUsMTcuNSBDMTUuMDYxNDY3NSwxNy43NzYxNDI0IDE0LjgzNzYwOTgsMTggMTQuNTYxNDY3NSwxOCBMMTMuNTYxNDY3NSwxOCBDMTMuMjg1MzI1MSwxOCAxMy4wNjE0Njc1LDE3Ljc3NjE0MjQgMTMuMDYxNDY3NSwxNy41IEMxMy4wNjE0Njc1LDE3LjIyMzg1NzYgMTMuMjg1MzI1MSwxNyAxMy41NjE0Njc1LDE3IEwxNC41NjE0Njc1LDE3IFogTTExLjU2MTQ2NzUsMTcgQzExLjgzNzYwOTgsMTcgMTIuMDYxNDY3NSwxNy4yMjM4NTc2IDEyLjA2MTQ2NzUsMTcuNSBDMTIuMDYxNDY3NSwxNy43NzYxNDI0IDExLjgzNzYwOTgsMTggMTEuNTYxNDY3NSwxOCBMMTAuNTYxNDY3NSwxOCBDMTAuMjg1MzI1MSwxOCAxMC4wNjE0Njc1LDE3Ljc3NjE0MjQgMTAuMDYxNDY3NSwxNy41IEMxMC4wNjE0Njc1LDE3LjIyMzg1NzYgMTAuMjg1MzI1MSwxNyAxMC41NjE0Njc1LDE3IEwxMS41NjE0Njc1LDE3IFogTTguNTYxNDY3NDYsMTcgQzguODM3NjA5ODMsMTcgOS4wNjE0Njc0NiwxNy4yMjM4NTc2IDkuMDYxNDY3NDYsMTcuNSBDOS4wNjE0Njc0NiwxNy43NzYxNDI0IDguODM3NjA5ODMsMTggOC41NjE0Njc0NiwxOCBMNy41NjE0Njc0NiwxOCBDNy4yODUzMjUwOCwxOCA3LjA2MTQ2NzQ2LDE3Ljc3NjE0MjQgNy4wNjE0Njc0NiwxNy41IEM3LjA2MTQ2NzQ2LDE3LjIyMzg1NzYgNy4yODUzMjUwOCwxNyA3LjU2MTQ2NzQ2LDE3IEw4LjU2MTQ2NzQ2LDE3IFogTTUuNTYxNDY3NDYsMTcgQzUuODM3NjA5ODMsMTcgNi4wNjE0Njc0NiwxNy4yMjM4NTc2IDYuMDYxNDY3NDYsMTcuNSBDNi4wNjE0Njc0NiwxNy43NzYxNDI0IDUuODM3NjA5ODMsMTggNS41NjE0Njc0NiwxOCBMNC41NjE0Njc0NiwxOCBDNC4yODUzMjUwOCwxOCA0LjA2MTQ2NzQ2LDE3Ljc3NjE0MjQgNC4wNjE0Njc0NiwxNy41IEM0LjA2MTQ2NzQ2LDE3LjIyMzg1NzYgNC4yODUzMjUwOCwxNyA0LjU2MTQ2NzQ2LDE3IEw1LjU2MTQ2NzQ2LDE3IFogTTMuMjI3Nzk4ODYsMTYuMjk1MTc1MyBDMy4zNzQ0NTY3MSwxNi41MjkxNTQxIDMuMzAzNjY5MDksMTYuODM3NzIxMSAzLjA2OTY5MDI3LDE2Ljk4NDM3ODkgQzIuODM1NzExNDUsMTcuMTMxMDM2OCAyLjUyNzE0NDQ3LDE3LjA2MDI0OTEgMi4zODA0ODY2MiwxNi44MjYyNzAzIEMyLjE1NjgyMTIyLDE2LjQ2OTQzMzIgMi4wMjYwOTYyOSwxNi4wNjA5NTM1IDIuMDAzNTIxMTUsMTUuNjMzNTk2MyBDMS45ODg5NTQyNCwxNS4zNTc4Mzg0IDIuMjAwNjkxMzcsMTUuMTIyNDgzNiAyLjQ3NjQ0OTI3LDE1LjEwNzkxNjcgQzIuNzUyMjA3MTYsMTUuMDkzMzQ5OCAyLjk4NzU2MTkyLDE1LjMwNTA4NjkgMy4wMDIxMjg4MiwxNS41ODA4NDQ4IEMzLjAxNTY3NjQyLDE1LjgzNzMwNjcgMy4wOTM3ODExLDE2LjA4MTM2MjUgMy4yMjc3OTg4NiwxNi4yOTUxNzUzIFogTTMsMTMuNjIyOTM0OSBDMywxMy44OTkwNzczIDIuNzc2MTQyMzcsMTQuMTIyOTM0OSAyLjUsMTQuMTIyOTM0OSBDMi4yMjM4NTc2MywxNC4xMjI5MzQ5IDIsMTMuODk5MDc3MyAyLDEzLjYyMjkzNDkgTDIsMTIuNjIyOTM0OSBDMiwxMi4zNDY3OTI1IDIuMjIzODU3NjMsMTIuMTIyOTM0OSAyLjUsMTIuMTIyOTM0OSBDMi43NzYxNDIzNywxMi4xMjI5MzQ5IDMsMTIuMzQ2NzkyNSAzLDEyLjYyMjkzNDkgTDMsMTMuNjIyOTM0OSBaIE0zLDEwLjYyMjkzNDkgQzMsMTAuODk5MDc3MyAyLjc3NjE0MjM3LDExLjEyMjkzNDkgMi41LDExLjEyMjkzNDkgQzIuMjIzODU3NjMsMTEuMTIyOTM0OSAyLDEwLjg5OTA3NzMgMiwxMC42MjI5MzQ5IEwyLDkuNjIyOTM0OTIgQzIsOS4zNDY3OTI1NCAyLjIyMzg1NzYzLDkuMTIyOTM0OTIgMi41LDkuMTIyOTM0OTIgQzIuNzc2MTQyMzcsOS4xMjI5MzQ5MiAzLDkuMzQ2NzkyNTQgMyw5LjYyMjkzNDkyIEwzLDEwLjYyMjkzNDkgWiBNMyw3LjYyMjkzNDkyIEMzLDcuODk5MDc3MjkgMi43NzYxNDIzNyw4LjEyMjkzNDkyIDIuNSw4LjEyMjkzNDkyIEMyLjIyMzg1NzYzLDguMTIyOTM0OTIgMiw3Ljg5OTA3NzI5IDIsNy42MjI5MzQ5MiBMMiw3LjUgQzIsNy4yMjM4NTc2MyAyLjIyMzg1NzYzLDcgMi41LDcgQzIuNzc2MTQyMzcsNyAzLDcuMjIzODU3NjMgMyw3LjUgTDMsNy42MjI5MzQ5MiBaIE00LjUsMiBMMTUuNSwyIEMxNi44ODA3MTE5LDIgMTgsMy4xMTkyODgxMyAxOCw0LjUgTDE4LDUuNSBDMTgsNS43NzYxNDIzNyAxNy43NzYxNDI0LDYgMTcuNSw2IEwyLjUsNiBDMi4yMjM4NTc2Myw2IDIsNS43NzYxNDIzNyAyLDUuNSBMMiw0LjUgQzIsMy4xMTkyODgxMyAzLjExOTI4ODEzLDIgNC41LDIgWiBNMTAuMzQ0OTA1Myw5LjQ0MjY4NDM0IEwxMi4xNjI5MTE3LDExLjI2MDY5MDcgQzEyLjMwMzYwNDYsMTEuNDEwMDY4MyAxMi4zNDEyMzg0LDExLjYxOTY2MDEgMTIuMjYzMDc1OCwxMS43OTk3MjM4IEMxMi4xODU0OTIsMTEuOTc5Nzg3NSAxMi4wMTQxMTMxLDEyLjA5MDk1MjIgMTEuODE1NTIyLDEyLjA5MDk1MjIgTDExLjEyNTk1MzMsMTIuMDkwOTUyMiBMMTAuNzc0NTEwNywxNC42MjExMDc2IEMxMC43MjQxMzkyLDE1LjAwODQ0NzIgMTAuMzg3MTcxMSwxNS4zMDMxNDk1IDkuOTkwNTY3NzksMTUuMzAzMTQ5NSBDOS45NTY0MDc4LDE1LjMwMzE0OTUgOS45MjE2Njg4MiwxNS4zMDA4MzM1IDkuODg3NTA4ODMsMTUuMjk2NzgwNiBDOS41Mjk2OTczOSwxNS4yNDA2MTkzIDkuMjUzNTIyNTMsMTQuOTYxNTQ5NSA5LjIxMDA5ODgyLDE0LjYxODIxMjcgTDguODQ5MzkyNDYsMTIuMDkwOTUyMiBMOC4xODk5MzA5MSwxMi4wOTA5NTIyIEM3Ljk4OTAyMzg0LDEyLjA5MDk1MjIgNy44MTAxMTgxMiwxMS45NzI4Mzk3IDcuNzM0MjcxMzUsMTEuNzkwNDYwMSBDNy42NTg0MjQ1OSwxMS42MDY5MjI1IDcuNjk5NTMyMzgsMTEuNDAzNjk5NSA3Ljg0MjU0MTE2LDExLjI2MDY5MDcgTDkuNjYwNTQ3NTMsOS40NDI2ODQzNCBDOS43NTA4Njg4Niw5LjM1Mjk0MTk5IDkuODcyNDU1MjgsOS4zMDMxNDk0NiAxMC4wMDI3MjY0LDkuMzAzMTQ5NDYgQzEwLjEzMjk5NzYsOS4zMDMxNDk0NiAxMC4yNTQ1ODQsOS4zNTI5NDE5OSAxMC4zNDQ5MDUzLDkuNDQyNjg0MzQgWiIgaWQ9InBhdGgtMSI+PC9wYXRoPgogICAgPC9kZWZzPgogICAgPGcgaWQ9IlR1dG9yaWFscy9TaGluayIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPG1hc2sgaWQ9Im1hc2stMiIgZmlsbD0id2hpdGUiPgogICAgICAgICAgICA8dXNlIHhsaW5rOmhyZWY9IiNwYXRoLTEiPjwvdXNlPgogICAgICAgIDwvbWFzaz4KICAgICAgICA8ZyBpZD0iUmVjdGFuZ2xlIiBmaWxsLXJ1bGU9Im5vbnplcm8iPjwvZz4KICAgICAgICA8ZyBpZD0iV2hpdGUiIG1hc2s9InVybCgjbWFzay0yKSIgZmlsbD0iI0ZGRkZGRiI+CiAgICAgICAgICAgIDxyZWN0IGlkPSJDb2xvciIgeD0iMCIgeT0iMCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIj48L3JlY3Q+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4=";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/add-backdrop.LTR.png":
/*!************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/add-backdrop.LTR.png ***!
  \************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/add-backdrop.LTR.739aaba44ece850bef76.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/add-effects.en.png":
/*!**********************************************************!*\
  !*** ./src/lib/libraries/decks/steps/add-effects.en.png ***!
  \**********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/add-effects.en.271fe87512284ea5a176.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/add-sprite.LTR.gif":
/*!**********************************************************!*\
  !*** ./src/lib/libraries/decks/steps/add-sprite.LTR.gif ***!
  \**********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/add-sprite.LTR.42ed010d53b81aec0679.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/add-variable.en.gif":
/*!***********************************************************!*\
  !*** ./src/lib/libraries/decks/steps/add-variable.en.gif ***!
  \***********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/add-variable.en.c9511f360d83de3bce6b.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/animate-char-add-sound.en.png":
/*!*********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/animate-char-add-sound.en.png ***!
  \*********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/animate-char-add-sound.en.9e7a8bf737637a20dacd.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/animate-char-change-color.en.png":
/*!************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/animate-char-change-color.en.png ***!
  \************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/animate-char-change-color.en.683a168bd0f8b3ae87fd.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/animate-char-jump.en.png":
/*!****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/animate-char-jump.en.png ***!
  \****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/animate-char-jump.en.e69b327a1b60b153f51d.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/animate-char-move.en.png":
/*!****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/animate-char-move.en.png ***!
  \****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/animate-char-move.en.b057370f6873a62241f6.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/animate-char-pick-sprite.LTR.gif":
/*!************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/animate-char-pick-sprite.LTR.gif ***!
  \************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/animate-char-pick-sprite.LTR.0b35c3a02f8b6bd517d9.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/animate-char-say-something.en.png":
/*!*************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/animate-char-say-something.en.png ***!
  \*************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/animate-char-say-something.en.3673311acab7c2a02d43.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/animate-char-talk.en.png":
/*!****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/animate-char-talk.en.png ***!
  \****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/animate-char-talk.en.84043284d2bf8d98eaf8.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/change-size.en.png":
/*!**********************************************************!*\
  !*** ./src/lib/libraries/decks/steps/change-size.en.png ***!
  \**********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/change-size.en.97b539a9234a4dab6050.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/chase-game-add-backdrop.LTR.gif":
/*!***********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/chase-game-add-backdrop.LTR.gif ***!
  \***********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/chase-game-add-backdrop.LTR.df1e4e6760d6cfff89a7.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/chase-game-add-sprite1.LTR.gif":
/*!**********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/chase-game-add-sprite1.LTR.gif ***!
  \**********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/chase-game-add-sprite1.LTR.efd7de8f57f6d47445c1.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/chase-game-add-sprite2.LTR.gif":
/*!**********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/chase-game-add-sprite2.LTR.gif ***!
  \**********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/chase-game-add-sprite2.LTR.7c1343b98e6b76c182a8.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/chase-game-change-score.en.png":
/*!**********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/chase-game-change-score.en.png ***!
  \**********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/chase-game-change-score.en.805bd19e55fcfb40b332.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/chase-game-move-randomly.en.png":
/*!***********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/chase-game-move-randomly.en.png ***!
  \***********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/chase-game-move-randomly.en.6adb9b968cd1c25cad10.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/chase-game-play-sound.en.png":
/*!********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/chase-game-play-sound.en.png ***!
  \********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/chase-game-play-sound.en.ac71335f6961bc4cefd4.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/chase-game-right-left.en.png":
/*!********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/chase-game-right-left.en.png ***!
  \********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/chase-game-right-left.en.000853e4f4cf983a3e8c.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/chase-game-up-down.en.png":
/*!*****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/chase-game-up-down.en.png ***!
  \*****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/chase-game-up-down.en.24d55c2bdbfda43cd74f.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/cn-backdrop.en.png":
/*!**********************************************************!*\
  !*** ./src/lib/libraries/decks/steps/cn-backdrop.en.png ***!
  \**********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/cn-backdrop.en.45686dbab02e5bfe8dcb.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/cn-collect.en.png":
/*!*********************************************************!*\
  !*** ./src/lib/libraries/decks/steps/cn-collect.en.png ***!
  \*********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/cn-collect.en.f8e0214f95236c4941e3.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/cn-glide.en.png":
/*!*******************************************************!*\
  !*** ./src/lib/libraries/decks/steps/cn-glide.en.png ***!
  \*******************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/cn-glide.en.7c71210a204459473c95.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/cn-pick-sprite.LTR.gif":
/*!**************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/cn-pick-sprite.LTR.gif ***!
  \**************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/cn-pick-sprite.LTR.6fe9f9f6e7c071455bb6.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/cn-say.en.png":
/*!*****************************************************!*\
  !*** ./src/lib/libraries/decks/steps/cn-say.en.png ***!
  \*****************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/cn-say.en.3ef47cd9de72c9490a31.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/cn-score.en.png":
/*!*******************************************************!*\
  !*** ./src/lib/libraries/decks/steps/cn-score.en.png ***!
  \*******************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/cn-score.en.cea052dc75a4f68f1a4a.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/cn-show-character.LTR.gif":
/*!*****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/cn-show-character.LTR.gif ***!
  \*****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/cn-show-character.LTR.0011b33b66457f864a30.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/code-cartoon-01-say-something.en.png":
/*!****************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/code-cartoon-01-say-something.en.png ***!
  \****************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/code-cartoon-01-say-something.en.51f62929788625f14a12.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/code-cartoon-02-animate.en.png":
/*!**********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/code-cartoon-02-animate.en.png ***!
  \**********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/code-cartoon-02-animate.en.d0de3dbfb3730707467d.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/code-cartoon-03-select-different-character.LTR.png":
/*!******************************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/code-cartoon-03-select-different-character.LTR.png ***!
  \******************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/code-cartoon-03-select-different-character.LTR.8c13f742b18587c21420.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/code-cartoon-04-use-minus-sign.en.png":
/*!*****************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/code-cartoon-04-use-minus-sign.en.png ***!
  \*****************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/code-cartoon-04-use-minus-sign.en.698ef15131ee7afb084c.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/code-cartoon-05-grow-shrink.en.png":
/*!**************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/code-cartoon-05-grow-shrink.en.png ***!
  \**************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/code-cartoon-05-grow-shrink.en.847dd8f8c24123a89639.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/code-cartoon-06-select-another-different-character.LTR.png":
/*!**************************************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/code-cartoon-06-select-another-different-character.LTR.png ***!
  \**************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/code-cartoon-06-select-another-different-character.LTR.c5e54268164eadcafa13.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/code-cartoon-07-jump.en.png":
/*!*******************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/code-cartoon-07-jump.en.png ***!
  \*******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/code-cartoon-07-jump.en.ccc994f6531e23f20cb1.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/code-cartoon-08-change-scenes.en.png":
/*!****************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/code-cartoon-08-change-scenes.en.png ***!
  \****************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/code-cartoon-08-change-scenes.en.b649dcd4da5c78e38bd7.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/code-cartoon-09-glide-around.en.png":
/*!***************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/code-cartoon-09-glide-around.en.png ***!
  \***************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/code-cartoon-09-glide-around.en.35d81c0b48cd9393fd7c.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/code-cartoon-10-change-costumes.en.png":
/*!******************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/code-cartoon-10-change-costumes.en.png ***!
  \******************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/code-cartoon-10-change-costumes.en.8a061f8e13b047da286f.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/code-cartoon-11-choose-more-characters.LTR.png":
/*!**************************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/code-cartoon-11-choose-more-characters.LTR.png ***!
  \**************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/code-cartoon-11-choose-more-characters.LTR.8a0ca3ba4092266d0627.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/fly-choose-backdrop.LTR.gif":
/*!*******************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/fly-choose-backdrop.LTR.gif ***!
  \*******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/fly-choose-backdrop.LTR.57b4371e91c1437849b2.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/fly-choose-character.LTR.png":
/*!********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/fly-choose-character.LTR.png ***!
  \********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/fly-choose-character.LTR.b6451bd41221e0ebef9c.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/fly-choose-scenery.LTR.gif":
/*!******************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/fly-choose-scenery.LTR.gif ***!
  \******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/fly-choose-scenery.LTR.1b73747e05f1e66f7e25.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/fly-flying-heart.en.png":
/*!***************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/fly-flying-heart.en.png ***!
  \***************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/fly-flying-heart.en.9380de8daef16e0dc6b6.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/fly-keep-score.en.png":
/*!*************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/fly-keep-score.en.png ***!
  \*************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/fly-keep-score.en.cf26d6037a9b4fbba6e9.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/fly-make-interactive.en.png":
/*!*******************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/fly-make-interactive.en.png ***!
  \*******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/fly-make-interactive.en.65982d0fe3c1c51d5175.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/fly-move-scenery.en.png":
/*!***************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/fly-move-scenery.en.png ***!
  \***************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/fly-move-scenery.en.2c81458d2d6c90f4b3c4.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/fly-object-to-collect.LTR.png":
/*!*********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/fly-object-to-collect.LTR.png ***!
  \*********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/fly-object-to-collect.LTR.8a81f6b82f7a2e6efdac.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/fly-say-something.en.png":
/*!****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/fly-say-something.en.png ***!
  \****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/fly-say-something.en.d0b4a333e34ac8d5c856.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/fly-select-flyer.LTR.png":
/*!****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/fly-select-flyer.LTR.png ***!
  \****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/fly-select-flyer.LTR.d012da76b57d0653a25c.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/fly-switch-costume.en.png":
/*!*****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/fly-switch-costume.en.png ***!
  \*****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/fly-switch-costume.en.e7a13bc20dc5e8c77d12.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/glide-around-back-and-forth.en.png":
/*!**************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/glide-around-back-and-forth.en.png ***!
  \**************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/glide-around-back-and-forth.en.405df25772d831074eb1.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/glide-around-point.en.png":
/*!*****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/glide-around-point.en.png ***!
  \*****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/glide-around-point.en.00b8fd0fbdc14136504f.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/hide-show.en.png":
/*!********************************************************!*\
  !*** ./src/lib/libraries/decks/steps/hide-show.en.png ***!
  \********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/hide-show.en.fbab79667a258440d762.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/imagine-change-costumes.en.png":
/*!**********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/imagine-change-costumes.en.png ***!
  \**********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/imagine-change-costumes.en.863a431f5a841f808062.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/imagine-choose-another-backdrop.LTR.png":
/*!*******************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/imagine-choose-another-backdrop.LTR.png ***!
  \*******************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/imagine-choose-another-backdrop.LTR.ed0ee289a23ad1c0cad5.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/imagine-choose-another-sprite.LTR.png":
/*!*****************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/imagine-choose-another-sprite.LTR.png ***!
  \*****************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/imagine-choose-another-sprite.LTR.382b3239922223bd857c.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/imagine-choose-any-sprite.LTR.png":
/*!*************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/imagine-choose-any-sprite.LTR.png ***!
  \*************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/imagine-choose-any-sprite.LTR.afeb2801c7076e47b539.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/imagine-choose-backdrop.LTR.png":
/*!***********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/imagine-choose-backdrop.LTR.png ***!
  \***********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/imagine-choose-backdrop.LTR.034c274c8ab97fdb3975.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/imagine-choose-sound.en.png":
/*!*******************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/imagine-choose-sound.en.png ***!
  \*******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/imagine-choose-sound.en.21fbcded3da99e037136.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/imagine-click-green-flag.en.png":
/*!***********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/imagine-click-green-flag.en.png ***!
  \***********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/imagine-click-green-flag.en.e4bb5388ad198f29326f.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/imagine-fly-around.en.png":
/*!*****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/imagine-fly-around.en.png ***!
  \*****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/imagine-fly-around.en.3f849ea282961c9b83eb.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/imagine-glide-to-point.en.png":
/*!*********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/imagine-glide-to-point.en.png ***!
  \*********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/imagine-glide-to-point.en.6113622464c234475115.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/imagine-grow-shrink.en.png":
/*!******************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/imagine-grow-shrink.en.png ***!
  \******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/imagine-grow-shrink.en.8fb2cd36ab770d430d46.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/imagine-left-right.en.png":
/*!*****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/imagine-left-right.en.png ***!
  \*****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/imagine-left-right.en.73986486a1a4556df536.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/imagine-record-a-sound.en.gif":
/*!*********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/imagine-record-a-sound.en.gif ***!
  \*********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/imagine-record-a-sound.en.857d7298041194367b9a.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/imagine-switch-backdrops.en.png":
/*!***********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/imagine-switch-backdrops.en.png ***!
  \***********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/imagine-switch-backdrops.en.5e695f7b81f4bd606ea4.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/imagine-type-what-you-want.en.png":
/*!*************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/imagine-type-what-you-want.en.png ***!
  \*************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/imagine-type-what-you-want.en.2f57a5396aa1bf61c38e.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/imagine-up-down.en.png":
/*!**************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/imagine-up-down.en.png ***!
  \**************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/imagine-up-down.en.f272d1980ab7e1be0562.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/intro-1-move.en.gif":
/*!***********************************************************!*\
  !*** ./src/lib/libraries/decks/steps/intro-1-move.en.gif ***!
  \***********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/intro-1-move.en.35a023a211c9e123ef88.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/intro-2-say.en.gif":
/*!**********************************************************!*\
  !*** ./src/lib/libraries/decks/steps/intro-2-say.en.gif ***!
  \**********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/intro-2-say.en.b277b8762debfb5c3a6b.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/intro-3-green-flag.en.gif":
/*!*****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/intro-3-green-flag.en.gif ***!
  \*****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/intro-3-green-flag.en.5e2cf7b1d36c26f8b8c3.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/move-arrow-keys-left-right.en.png":
/*!*************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/move-arrow-keys-left-right.en.png ***!
  \*************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/move-arrow-keys-left-right.en.785276cd2ac25c6b9e73.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/move-arrow-keys-up-down.en.png":
/*!**********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/move-arrow-keys-up-down.en.png ***!
  \**********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/move-arrow-keys-up-down.en.6a1a4e5a0b0b6178c626.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/music-make-beat.en.png":
/*!**************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/music-make-beat.en.png ***!
  \**************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/music-make-beat.en.b48dd01130cec0b7f91f.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/music-make-beatbox.en.png":
/*!*****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/music-make-beatbox.en.png ***!
  \*****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/music-make-beatbox.en.bbea375f6378de561164.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/music-make-song.en.png":
/*!**************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/music-make-song.en.png ***!
  \**************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/music-make-song.en.2e0f5b9b7a06c2d50004.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/music-pick-instrument.LTR.gif":
/*!*********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/music-pick-instrument.LTR.gif ***!
  \*********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/music-pick-instrument.LTR.63c8fb90b1eb30d8faf7.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/music-play-sound.en.png":
/*!***************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/music-play-sound.en.png ***!
  \***************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/music-play-sound.en.637d8e3d86c55bab69e4.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/name-change-color.en.png":
/*!****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/name-change-color.en.png ***!
  \****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/name-change-color.en.7d3a3face346890508fb.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/name-grow.en.png":
/*!********************************************************!*\
  !*** ./src/lib/libraries/decks/steps/name-grow.en.png ***!
  \********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/name-grow.en.31033144e14c0bb0ae2e.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/name-pick-letter.LTR.gif":
/*!****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/name-pick-letter.LTR.gif ***!
  \****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/name-pick-letter.LTR.c376ac42ba0eee346412.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/name-pick-letter2.LTR.gif":
/*!*****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/name-pick-letter2.LTR.gif ***!
  \*****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/name-pick-letter2.LTR.af6c5e7043dd84000c54.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/name-play-sound.en.png":
/*!**************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/name-play-sound.en.png ***!
  \**************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/name-play-sound.en.b8aff50f8793580d6936.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/name-spin.en.png":
/*!********************************************************!*\
  !*** ./src/lib/libraries/decks/steps/name-spin.en.png ***!
  \********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/name-spin.en.1ccfcb5fd3c161ec6e44.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/pick-backdrop.LTR.gif":
/*!*************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/pick-backdrop.LTR.gif ***!
  \*************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/pick-backdrop.LTR.8d67c0cc444eaeaca805.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/pong-add-a-paddle.LTR.gif":
/*!*****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/pong-add-a-paddle.LTR.gif ***!
  \*****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/pong-add-a-paddle.LTR.1ea752cba084af62649d.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/pong-add-backdrop.LTR.png":
/*!*****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/pong-add-backdrop.LTR.png ***!
  \*****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/pong-add-backdrop.LTR.d470248cd235c3544220.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/pong-add-ball-sprite.LTR.png":
/*!********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/pong-add-ball-sprite.LTR.png ***!
  \********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/pong-add-ball-sprite.LTR.c1f42703b6047c0687a4.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/pong-add-code-to-ball.en.png":
/*!********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/pong-add-code-to-ball.en.png ***!
  \********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/pong-add-code-to-ball.en.d728f305eb7336613732.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/pong-add-line.LTR.gif":
/*!*************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/pong-add-line.LTR.gif ***!
  \*************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/pong-add-line.LTR.9d352e96823fa81f2f76.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/pong-bounce-around.en.png":
/*!*****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/pong-bounce-around.en.png ***!
  \*****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/pong-bounce-around.en.f3eced34b594951ace5f.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/pong-choose-score.en.png":
/*!****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/pong-choose-score.en.png ***!
  \****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/pong-choose-score.en.d10a34e19e07d9ba4f11.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/pong-game-over.en.png":
/*!*************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/pong-game-over.en.png ***!
  \*************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/pong-game-over.en.212941173b83fbc5a404.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/pong-insert-change-score.en.png":
/*!***********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/pong-insert-change-score.en.png ***!
  \***********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/pong-insert-change-score.en.d00d5538ae5cae651991.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/pong-move-the-paddle.en.png":
/*!*******************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/pong-move-the-paddle.en.png ***!
  \*******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/pong-move-the-paddle.en.40da269fec27e12b6069.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/pong-reset-score.en.png":
/*!***************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/pong-reset-score.en.png ***!
  \***************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/pong-reset-score.en.a7102d5c3483d79f2cb1.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/pong-select-ball.LTR.png":
/*!****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/pong-select-ball.LTR.png ***!
  \****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/pong-select-ball.LTR.4a7eba64b7666cd4c380.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/pop-game-change-color.en.png":
/*!********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/pop-game-change-color.en.png ***!
  \********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/pop-game-change-color.en.35c3970891eb911f679b.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/pop-game-change-score.en.png":
/*!********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/pop-game-change-score.en.png ***!
  \********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/pop-game-change-score.en.199c103c3f733032aecd.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/pop-game-pick-sprite.LTR.gif":
/*!********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/pop-game-pick-sprite.LTR.gif ***!
  \********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/pop-game-pick-sprite.LTR.701e72920ce1528819b4.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/pop-game-play-sound.en.png":
/*!******************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/pop-game-play-sound.en.png ***!
  \******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/pop-game-play-sound.en.00587c9232d07371b8d9.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/pop-game-random-position.en.png":
/*!***********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/pop-game-random-position.en.png ***!
  \***********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/pop-game-random-position.en.6bc3585d97c0d5b3ce3f.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/pop-game-reset-score.en.png":
/*!*******************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/pop-game-reset-score.en.png ***!
  \*******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/pop-game-reset-score.en.04635554fcde3556d5a4.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/record-a-sound-choose-sound.en.png":
/*!**************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/record-a-sound-choose-sound.en.png ***!
  \**************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/record-a-sound-choose-sound.en.9f8688afc5f84878273a.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/record-a-sound-click-record.en.png":
/*!**************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/record-a-sound-click-record.en.png ***!
  \**************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/record-a-sound-click-record.en.7916ec3f0cfae2ab9a4f.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/record-a-sound-play-your-sound.en.png":
/*!*****************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/record-a-sound-play-your-sound.en.png ***!
  \*****************************************************************************/
/***/ ((module) => {

module.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAA4QAAAGQCAMAAADBSF6tAAACKFBMVEX////5+fnl8P/PY8//vwDJT8nEzNm9Qr1Mv1bsp63GUsbMmQDbndtGmj3bitvnsefRnqXRd1/GTMbKW8r4+Pnz2PPXe9f/z0BFmT3/34Dd3d3iyXzy1PLkp+TBSsHlrAC4SrjytQDu4bvv7+//78Dm5ubSbdLJZsn57Pm/Rb/QtQ/89vzETcPhnuHYgNjk7PvUnqbBR8HVd9XXoKf89fzuxu7qu+pKr0z/xyD/wxD/+/DkqOT24vbOYc7/12Dw0PDopazIV8j/yzDelN7EScTo6OjVrbbMWsxLtk/dkd3TcNO/S7/NXs1Ho0P7vAD/67D/01D/45D/23DUnwD/56D13/X/9+DrsADepgDrvevZogD/89BgukjPngr1ugH17vXz7drahtpOvFPdpt1Hn0FGnD/WqynG0N3e6/fR2+nXsDnHYcf28+nUj9PahkeeqyDSoxbitOKky7BxsHHdvV1YsESzsBn09fbX4enhnOHHVcfBUp74tQzL1OHo1Zvlz4xapVZZukxKqkfb5PHmvebx58rNeMq11cS8VbyZxqHgw2xQmzn3+f3s8Pby4PLq6urqy+ri4uLXk9fJa8nXs7zTpq6Jvo9cnjbougjiqgDShdLr26tQoErcuAv8/v/i5/HJ4NzczNi/29Gs0LjdoamCpinu1+6/SLLEWZJgp13at0lnoDJzoi7vqBzA29DBYcHHYITLcm7Gbl/du1fFsxPXuMJmqWPlmC9dWUeDAAAa2UlEQVR42uzdva7aMBiA4coTDJZ8JxyJwSvTURZuIiISc7MwIhaUHZgY+FtYztZeXw2kTQPF53NDdCTnfaQog+dXsS3F/vaHAvAViBAIQ4RAbIgQCEOEQGyIEAhDhEBsiBAIQ4RAbIgQCEOEQGyIEAhDhEBsiBAIQ4RAbIgQCEOEQGyIEAhDhEBsiBAIQ4RAbIgQCEOEQGyIEAJFlk+Vs1sWy536X4OVubMaKBAhJLTWm815614T92zPm+VUBRv8MOatxpj1ngyJEBL6YmKTtNfrpYm9lHhUNdNiqfwG7+Zt1K8ZuQzfqZAIIeCiy2yv4jKcFNNqfFpstVZerkHjGqTCe0QIEReh7dVYrbfFh7r6OM61ozyuDZ76fSp8QISQqCKsJJl2tnk+1xdjf4SuwctklAofESFEqggr6SLTpWyRJp4IPQ3eKtyrTiNCCFQR1iV2sbht13gi9DRYVrju9qeQCCFQRujhidDTYFlhxyekRAiBRhH6G3RGHV8WEiEEGkW48jfonIxZqe4iQgg0itDXYLU5o7qLCCHQMMJh/xNDIiRC+BBhm4gQAkTYJiKEABG2iQghQIRtIkIIEGGbiBACRNgmIoQAEbaJCCFAhG0iQggQYZuIEAJE2CYihEQZYZpYO7Y2SYnwhYgQArcI7UT/NrFE+DJECBEXXqadeb7J57cMifBFiBAil/42y5m6mS03Zz22aZVgasd6op5YG3Ma9X1GxqxVdxEhBFyE31XNYa5dh0l6XSku3Hh+UP/En/WfIEJIVBFWZrn+y/yonuGMGT8ihEgZYd0h/1kWmB+VB6eteREhRMoIH+0OgluaOHfUhwgh4IlQhhO4PYgQAs0j5C6K54gQEs0j5Famp4gQIs0j5H7CZ4gQAt4I5QZr8zasoUGHCCGSeSKU25s7NOgQIUSKLJ+qxgYrc2dFg4oIgS9HhEAYIgRiQ4RAGCIEYkOEQBgiBH6xZ8c2DMJAGIWdK/4J2MNjGU+AG1duwwph1ZSRCBhZMo153w5Pd6cbDRECbYgQGA0RAm2IEBgNEQJtiBAYDRECbYgQGA0RAm2IEBgNEQJtiBAYDRECbYgQGA0RAm2IEBjNL0LhaUKOxdslX2IOwm2I8OnibFVzFO71i/CFp5mWNUmKVlGkkNb3x+E2RPhw0yZlb2fmELa3wzEiRB9LVPCnDWYSPEeE6KUons7B1eEUEaKbEuxQ1sYxWEGE6CdHOxCVaLCGCNFP0mx/ZgUOwioiRD+r4tEg3BxqiBD9TJK3Hc8gvEKE6Cip2E5RcqgiQty7j0bxnrhAhOhoUbadLLbRC0SIjiYF2wniP3GBCNGTZDuSQx0RgghH88KTEeGX3TrUTSCIojCck9RhUYwgu5t9lFoMgk0TGtSKSQWCBMcqTA1B9w14yrKLbJv0UppcuP+nxhw3f3I9ECIjQg+EyIjQAyEyIvRAiIwIPRAiI0IPhMiI0AMhMiL0QIiMCD0QIiNCD2RVb2V2kFlVyaxmc94Q4d2RUT05yL4Zy+po31QT+6YOviFCD+w/vZJ5c7RHWD+bN9uJfVMF3xChB7Iaj2V2zYTNlRvO0bsjREaEHgiREaEHQmRE6IEQGRF6IERGhB4IkRGhB0JkROiBEBkReiBERoQeCJERoQdCZETogRAZEXogREaEHgiREaEHQmRE6IEQGRF6oH+wKsuUUs5t2y5Hg3Xb5nxKqSvLN8EPIvTgxvWlTV6PLuYvZ8100PTv+eiizamjRR+I0APdyH73nke9c3eLopg9fWtWFNPppcZlTh8rwYYIH5FuoEx5OeS3+BrfTzFOmz7F9abbC79HhI9If7TvTv3p2Sxen4yGEocQd9ymn+zau24CMRCFYY003WmpoEBLlEdJ68aFEZK3pEApKKhDzxsg3iBtXjDalXIjWvByW2t8vt7lr5n1OhUjtEiuMdut2wCdXqwOTYjLLTfTJIzQoitm4CYCPtR6tWrv2WEaRmjRpfegzQxMGIGp6rZD7qXnMEKL5BJvK8CnF5jeYdzwnuYkRmiR9PY6icDe6R1U82YcCnVihBb13kM3gA96L27qsZ5wK+3CCC3qmeAHMK/0roJHZIYdGKFFvRN0enfVghl2YIQW9VtE0xO8PsOt0D+M0KIe1zFNgg9TeawPQkcYoUWS5rDGotKHCsCK/++PMEKL0jbRd/igj+amwEToN0ZokSTYRuydDsAtsOTf+98YoUUJY3AFX+tAAofhH4zQIjnnEDHVwbTDkF+G3xihRXLGDr7WQQVEvmT7wggtOrOKLjF3OrDaYyfUYoQWySmziKDDc3Ms+YCmxQgtkhPegFqzEBB5S9pghBZJtw384KvolwpxciszIUaYE+mWwefgj9rjVvgejhHmRbphqha54MHrVkaYkfIiVHUeXEkZYT5KjFAdVkKMMBdFRqh78BUOI8xGmRFW3EcZYT4YYdEYYQ5Kj/D5SdLZO8MIc1B4hM/j8UiS2TvDCHNQeIRP45eRJLN3hhHmoPAIZTSSdPbOMMIclB5h4RhhDhhh0RhhDhhh0T7ZuXvlxGEgDuAUKu4NLPWq8gSSChfqGX8MQ2MmBQM1FfRcywNAkzLVpbwHvPWujDnncmjwTKLA/meOjbXmrMK/kT8yYYQphBE+dBhhCmGEDx1GmEIY4UOHEaYQRvjQYYQphBE+dBhhCmGEDx1GmEI+H+HL29f/CTdGyAgTyqcjPB3kr9Pu7Sjlr9ddNEdGSGGE95hPR/gk20y3kJWUm0iGjJDCCO8xX4FwvV3+wOy36+NL13jebX6LD8MIMYzwHvMVCKc/zllO5eaE47ujXB1O4qMwQgwjvMd8IULKdg03h5u3g5zuF/JJfBBGSGGE95gRCLXW+TiElMXP6XS63cMP8una8fCzumEmOezDCBlhkhmBEL6tRiPsgwivHQ8/9Q0zUbAPI2SESYYRPnQYYQr5dgizLPOMkBHeU+IQWjj1DVQDFQpKoFPf16o0gmJKpXIruv1spurMjkWY1Sr3Q4Q0JziauURoqEet2ogQmIZnhIww3cQhNLBnBVVDNUJYKAWe+rMJxOUCYqsJbviw7njXbjZ+FMLSTdpo/+5ytJ5gZubcwQPmbYu+lBNB3CgqRsgIU00cQuGAExY8t3MsrbgJBmE2+BPtoPqevhlhwBxoDxAWXaex1OkNzrrWrFXcbTBCRphqIhHOUJrHU5u2rKATfTYhHBWUqqwcgAl45pVGoLcjNC0/lVVQikuEZKups5ZiRR1LBqml83oOBeS2pchrxwgZYbKJREhrX4228MwmFM4KlDlDL+q8o0I2JDO7HWGBXyf0lwhxBs4IrA2OVQ0ZxCENxeK0sjARzwgZYbKJREindIEXmcbT+U4cQi3bHRQEt9rPElrZOIQNEqMnLvYvhDid0IEtSiW66ShIuwbSzSku5YyQEaaaSIToTzi4xAR/NV5kEgpIYNeHtrL/I9wvllcREqwuPUL8f+uLDsVZOmQfXIr5FQUjTDuRCOkyE5afEv4ByEaMQriYrqWUq+3yKkIVh5BSDBEaRsgI008sQgv7zsEhVIcCBgjLy0cwVxCuVvK4+f20e5Xr/SXC/RBhuL0TpdbaXyK03RpZQwfHXDbHS2Bs5SKEL0cZ4TdILEKhaWnp6hCh77ZmWtdXEMrDTmBOr/Lnsje4PjwLMTymD9UOH8zMLYhzUMNMynBBCkM6+CzOD2asY4SMMNVEI+yejKq2NmKIUBT4LiBvS3YNYb/g7Q7rnwsUuIXlkcZDwtddXhbDVxQ0m6bM9XlMhRmEVl1WOEivKLK84aejjDDZRCM04R1h1tbqPULj+juzeITieXOQlOPmWQxTffiyXnedue06xtEFadO3+GU9I/wGiUYouhdxDqp/j1CY4KKy8QhpZAPZvYh/pXbEyYsBQht8atN16KjOXrT6X3xr+J6QESabaIT0sg6qh4oDUE2ongZypWpzua+l+h5hdEymlCr74/VH8yV0/HAmme1bFAsbpTXQYoSMMMlEIBybGITjw3/eghF+1zDChw4jTCGM8KHDCFMII/zD3h27JBDGYRznxx284LVIDuHgkEgILv0BDg5NSasihFuLdRSIQzqGg1Po0uKaLkG59O8lOFjSe9y7eM+9v+ezP9O9X2554VWNESJghKoxQgRHj3C5jXDpvGKEO4zQR0ePMBydjdxHjHCHEfro+BGGb2HmGCEjBMJHQlVjhAgYoWqMEAEjVI0RImCEqjFCBIxQNUaIgBGqxggRMELVGCEC7RHWqpKefxtGiEB5hLVyuSSp+bdhhAiUR1gtXzkcWv82jBCB8gil5HJm/dswQgTaI1SOESJghKoxQgSMUDVGiEDsHnuhrzqMkBHiELthdBN6qncrxAhRiN151A391IlmQowQhSSYRV0v/4Wd6O5eiBGikCTDKIqLf3yHjj7iIprN5uvhRIeXPiPMAUnSn5pDq6JTgmtDmZr3GSE8SfB+bRqnwW/tVsWsJ2FasTGFdkCZaTXMoM8I0UmCQX2b4KGCGU9SN3jJBDPWMlNGiE7snszz/591PEnbYDOgjBXMKyMEJ3aLehDYKmSDedE0c0YITuxMI7BXyAbzorJghODEzhSChArZYE5ULhghONcI9xWywXxghPCcI9xXyAZzgRHCSxGhe4VFNoiDEcJzjnBf4Sq2XJP5ZIM/7Nq9aoRAFIbhgcPwgc0SRbvYH3ADQkhnIQxs4xUlF5SUyR1mslnC5ocExd18ZzlvMZ2IA48O4xDlCOlbjFAqxePTy9XXnh+AQs7UNBY8VZxvHkdI33KEMoxdi29pe6aTavn2Cq60qIQuR0jf7wh5mzoAfSojTWWZFNB7tu+hI6TPJsKhywKJAH6UNDMUqhwhfSYRjspJ8J0h2bF1R0ifQYRDB2UluGcIjMKTI6TPHsKhRx+pKxWd0OQI6TOHMBtMkb2eSKEjpM8aQhMGqRQ6QvqsIWxNGHxTyLJJ6gjpM4awMGIwRgXJHqkjpM8WwgkajVRChSJHSJ8thC2Y/018LpHMnyOkzxTCce3F6K5pmt1hXD0FxQk2R0ifKYSqcd2aEEJzGP9uE8L1nAUpxwQ6QvqWIazr+k5O3jbfRo6qkP4T4e52HsKoKjO7yU+8FdmPP825I7zIliHMF9Zy8jYhBDnqlX3zWZUahsJ4IBTBRQIX7qxamVWIdFKwTLtpoYsKw4xuZzErGVz7ALoWcSWiO1/CVzT5enIz1rbeERWq/RZJT9JkuOfmNzn5M5sH0R+B8BDH8SH6mQ5HdiWET+9/fa3sCBOMMck50p7g8wXCf1JzgvDBkz8D4T10iDVjAxDebDabR8+8NlY3UdD9T+xvrUMXCP9XzQjCfjQax/GenzRzMJ1iti08TvviyI7e2iXxdhsnO1TEsbQJS1yL4zY+X86ESM/FVsevI+h1vNWng2sDWgcgfLYe0rNwYv/4SgiVECJfIPzfdE8IcyEEV61s1fcDIjNSVpl7cC/w8EASlZRC3VlGtjnnNNoU5TlZWVXZ1LczWR/Ch71o1NaetjbBjgm0B3UxWSdnnbcM2p6tkTAWn4DSnkHHsCZEemKQDN1sC9tmBEIL3Od3L53eNk2Dh1fvvq7Xj0I8Gg7s4RjvSlgZHNo5r2asFkINQwi/B58rAUeFf4uQBj3TP6TKFwjnpftBCB5MyqyKCwiNZlCd8dJmrauyRSknUX1awmpTWLc5xV2Ccom0rV2lzoBg90k9CB897kFIihLQ4imMQRexdEAV6g6AEI8JmMLzJYRBPAqdAkKoB+HN+j3qe3q7Xof90TffTXbMuxLWrcH7hXIGJAbD0RJ1xkMoGVQqes7grAZUCt11uUA4K10BIam+g7BlXppn3f8eOZgDYV7lZRepGIIw9T1Rv1Q0cUDRjbck4TY77aKDtq3t1OcQ3EW8s+KOzL0rJLC0TFau+DWKexBKvnL8niPuELTcnsYh3Kw/sSF9BYQQXDgGYUrvm2kIC6okCGtv1Ap9oRtqUDFSs0A4J10DYWNkikFDEDY2q1TuhlDG624GlDA6lSBNYG4Enak0BTAegJClhe0IpTp81iWE/QMKBpK6+W0XdUidgZ2zXtv8wCkqBUscEB5dpSdL9sNR2qxJwPIe5xKjED5bv2RDehcgfLwZh9BKl6lzRwhHByCEb0pTEoTSNaiq2hV2FtNSM7g4T+/qzALhjHQFhA1NdLqDECdXBX3/CqQtvqjrMOzAVGvfy0Bs5gPbAQi16nqquPGf9XMItcsLC2FsdQQkGtCQgFd4SBymZL0OxZQSYxx5Amqt4omZ8BUb0vsLCB9NQVh10Tub2h2F31o0wytp5ynlSFMoLKlvvJqqrk+9QDgjXQFh68cEQQgpYTSAUohHcxpbYTFTl91mjiY6FWHXh1ASdhKflfvPmoaw6DAhARKsBb2SAKEna/cjmyHdo1//ajQN4c16/YH9qFfr+0KoKNichLAmohR8nnn/GjiQ4g7kwrm4EVauz3yBcD66AsK7h9xDaBq/rhFAJuUVxhZJ+doi7PiBxtsRCPFSYE/+FMKEMNEJaRUhfPQ6X9J2JrImZsJVgNBbxxEIEY++/zDE4OaeEMKahhDPTfBbC7/RmxW19hCyC4kFwvnoVyAUBGGBHmqKOg1tcTahlapqBqV5GFj1b4YQa0IUrFYrHsVkgaKD69BbhzsId34STcYghFUA0z6E0xSCwT8GIU2APmhYIPw3dAWEGULMEI5mjsCLnc7UFvqoNUggKDWutvFhVYk2ZgDCyXD0ySCEmO7cYfyeQMP+CteAUXd7nIct1o8EIW2aongEQrRkxV6yKQhB4QSDdGUmQIj8KgixyA7hqPdbNyX2IEytZ5fD+hnqCggLijBTgtAQfBXlhc1R63WxcS5pEeQ3XwT1JwcgNMAUw27qnDAwEYMU3eGyc/nxyLraM6rwwjlACODYEcXDEKIlNL47ShR+HGeQjijCDksODw5DmI5uzJCXwSlSQjnvQXhLy0dhd8IWCGekKyBkhWhrGiV+fSLpZF1QhAR8IBpZgkYIxldthDNShR5YU92yAQi5dt10n8XG728HJvjRA8Mjmt6YP4yQjCQjghA60SvjEEZ79HNKpiDEzbW3owze+Bvc3oValikbgZAVMh85okjhN+BXMuy+NC7zrb9zcSXc2c4C4Zx0/WF9qgjCHFaKwopWLeGQ0B+6o16ry0PnFl/w0CCELQviQW8e3Pxwd5Qek6ND8LSDscO5mSZeVsWW+Xul+zgGUHh0pTu6NRrSi353q2TPw8YMVYxTGBgcvLaWM9IQhHL0sB5vQkBL6fB/6EMYnJpmC4Qz0tXX1uqc+6DIMAiHVf4lzS/kWoTLaJKMbmNBY7C0QxBSx3X5PYTPJ39OeOCX1go8knZk9MSjCXFLXBL2cCYECj2DUz8olPRXDUGo0lEI6dur8He8GxZu//UgDC5e1oRz0hUQ8twUdBtbCOG4ymUpq5wsv9y7lDKykFKQlbeyRAdUVRq0zblCauXz3JSyVbk1ez+s/3vS7hiD77uA9WcUvtyyF1/A4NRP6zNZyhaXrnvXuZ2ElJUiRyANyirrNlz57kxTlhUe0drnilzcSLNszMxL39i7g5Y2gjCM430YygtLaWGT9iAYhJDCwPawpdccAtuDJF+gJykePXmSei7Sk0a9+QH8nLWxhaokdVaTPu/O87spvjf/zE6yzKREuNLr2+3Ox7A+xSaPedp98ceXxc+rK/xxubNo8I6G4tRDRUjv2SJ883t/t0azjV5C8fV29/Xp28t/Guz8Ut3/tdWBgCKk97wRvg1rVW32xMN3u9vbTziGreG4nEkR0ntUhIsdy+pFbvEXH96Hu1wvhU9FcvqvIqTn6sjDUDg6/Lc2jgvsFSE9XxGOo5sKWQ7gVoT8fEUYel4uoyitpjh/WxE64CzCMPGxLSwtMnw9oQhd8BZhqDxUWBrFV4SK0Ad3EYaK/4m0NI5vJxShD/4iDMdG/ulMw/Msqgg9cBhh6EXmR9Iy2oDkMxlF6IPHCMO4Mms4V8MyWmS5rV4ROuEywhB6A7Oa7vr6solmFdMyqAg9cBphCLMqmsW6KUk0TR3NYkG0G1SETriN8MakGBiROOArUBF64DnChR4Jxv4UoQ/uIxRF6J0i7DpFSE8Rdp0ipKcIu04R0lOEXacI6WG5ogriX7xUhOSw3JWRvfshLfRsXxGSw3Jz01Lo3rienipCcljhiu49SEk0q20fipAcVlcYq+Jvk15INJsU8t9UZq+gCNlhpfmJ3RMnSQlSvdyZn+nJHIqQHpJcHxYpj6gTm17M9yC0FCEDpLqwevzoBg9OIcwUIQMkO7R6/NgGtQqSU4QM0K5CNdgNipABWlaoBjtBETJA2wrVYBcoQgZoXaEa7ABFyADtK1SD/ilCBlhHhcdq0AlFyADtK4y9ZYcRqkEvFCEDtPZ9arEqHhqYXahBJxQhA7S3t385tYcOrq4hTihCBpCcKUIGkJwpQgaQnClCBpCcKUIGkJwpQgaQnClCBpCcKUIGkJwpQgZINTpCsjMkGw6RbKSZmxlF6A4SjbbOkD7TR6rz9JnhVvrMKPMZRcgg/T99iOSZ8356uJ+TZ4620meGmc8oQgZI1e8jWZsRzbSc0eOoO5CcKUIGkJwpQgaQnClCBpCcKUIGkJwpQgaQnClCBpCcKUIGkJwpQgaQnClCBpCcKUIGkJwpQgaQnClCBpCcKUIGkJwpQgaQnClCBpCcKcKf7daxjQJREARRVQ5YuKsN5WIiDETGF8PHalT1/PampFlAzIpwATErwgXErAgXELMiXEDMinABMSvCBcSsCBcQsyJcQMyKcAExK8IFxKwIFxCzIlxAzIpwATErwgXErAgXELMiXEDMinABMSvCBcSsCBcQsyJcQMyKcAExK8IFxKwIFxCzIlxAzIpwATErwgXErAgXELMiXEDMinABMSvCBcSsCBcQsyJcwKn7xbE3x66LY3cb7qsIfw6H7ueb882DU5/zzfU839zyTREuOL/0i+PN5zzC++9483qeby75pggXcOrx4Ng3kzZfbnpHfw4xK8IFxKwIFxCzIlxAzIpwATErwgXErAgXELMiXEDMinABMSvCBcSsCBcQsyJcQMyKcAExK8IFxKwIFxCzIlxAzIpwATErwgXErAgXELMiXEDMinABMSvCBcSsCBcQsyJcQMyKMInWPzVdMyLSAKSKAAAAAElFTkSuQmCC";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/record-a-sound-press-record-button.en.png":
/*!*********************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/record-a-sound-press-record-button.en.png ***!
  \*********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/record-a-sound-press-record-button.en.864f3052ab3f49c35b68.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/record-a-sound-sounds-tab.en.png":
/*!************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/record-a-sound-sounds-tab.en.png ***!
  \************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/record-a-sound-sounds-tab.en.96205cad1e7fd0c7e9d5.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/speech-add-extension.en.gif":
/*!*******************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/speech-add-extension.en.gif ***!
  \*******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/speech-add-extension.en.1634588e729f12cc8573.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/speech-add-sprite.LTR.gif":
/*!*****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/speech-add-sprite.LTR.gif ***!
  \*****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/speech-add-sprite.LTR.66c4abf4099e14375a63.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/speech-change-color.en.png":
/*!******************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/speech-change-color.en.png ***!
  \******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/speech-change-color.en.c80ea036ee5cfbc5613c.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/speech-grow-shrink.en.png":
/*!*****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/speech-grow-shrink.en.png ***!
  \*****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/speech-grow-shrink.en.9c6670a724fcb93f0458.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/speech-move-around.en.png":
/*!*****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/speech-move-around.en.png ***!
  \*****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/speech-move-around.en.49e176447e37140da6f5.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/speech-say-something.en.png":
/*!*******************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/speech-say-something.en.png ***!
  \*******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/speech-say-something.en.cda1015f26ecf7986b35.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/speech-set-voice.en.png":
/*!***************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/speech-set-voice.en.png ***!
  \***************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/speech-set-voice.en.9a851b78b248793cbb8b.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/speech-song.en.png":
/*!**********************************************************!*\
  !*** ./src/lib/libraries/decks/steps/speech-song.en.png ***!
  \**********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/speech-song.en.52c6fce72f8f80170c10.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/speech-spin.en.png":
/*!**********************************************************!*\
  !*** ./src/lib/libraries/decks/steps/speech-spin.en.png ***!
  \**********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/speech-spin.en.aa27762928c1dc3a126c.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/spin-point-in-direction.en.png":
/*!**********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/spin-point-in-direction.en.png ***!
  \**********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/spin-point-in-direction.en.1b1f10641683aca6c9af.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/spin-turn.en.png":
/*!********************************************************!*\
  !*** ./src/lib/libraries/decks/steps/spin-turn.en.png ***!
  \********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/spin-turn.en.c9e83835806c0aae5b2b.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/story-conversation.en.png":
/*!*****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/story-conversation.en.png ***!
  \*****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/story-conversation.en.eaef6f94445e6998a03d.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/story-flip.en.gif":
/*!*********************************************************!*\
  !*** ./src/lib/libraries/decks/steps/story-flip.en.gif ***!
  \*********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/story-flip.en.d6f1f594a486809ffd7c.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/story-hide-character.en.png":
/*!*******************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/story-hide-character.en.png ***!
  \*******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/story-hide-character.en.61eb92d6f6d535ed6803.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/story-pick-backdrop.LTR.gif":
/*!*******************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/story-pick-backdrop.LTR.gif ***!
  \*******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/story-pick-backdrop.LTR.b71afdeb3c313605616e.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/story-pick-backdrop2.LTR.gif":
/*!********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/story-pick-backdrop2.LTR.gif ***!
  \********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/story-pick-backdrop2.LTR.7ab53f9bcf39c5cd51b6.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/story-pick-sprite.LTR.gif":
/*!*****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/story-pick-sprite.LTR.gif ***!
  \*****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/story-pick-sprite.LTR.ba7b3edc2e914270eaa7.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/story-pick-sprite2.LTR.gif":
/*!******************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/story-pick-sprite2.LTR.gif ***!
  \******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/story-pick-sprite2.LTR.aa71937b3517b09fadb7.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/story-say-something.en.png":
/*!******************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/story-say-something.en.png ***!
  \******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/story-say-something.en.3e0accd769c45aecce7f.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/story-show-character.en.png":
/*!*******************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/story-show-character.en.png ***!
  \*******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/story-show-character.en.8d3a40f6a92a202defbb.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/story-switch-backdrop.en.png":
/*!********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/story-switch-backdrop.en.png ***!
  \********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/story-switch-backdrop.en.924ec7c6e8dc295a26a6.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/switch-costumes.en.png":
/*!**************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/switch-costumes.en.png ***!
  \**************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/switch-costumes.en.f1f70649811172a62b7c.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/talking-10-choose-third-backdrop.LTR.png":
/*!********************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/talking-10-choose-third-backdrop.LTR.png ***!
  \********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/talking-10-choose-third-backdrop.LTR.732af5f39332f8ad5017.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/talking-11-choose-sound.en.gif":
/*!**********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/talking-11-choose-sound.en.gif ***!
  \**********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/talking-11-choose-sound.en.f25b05fd7194af8fed79.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/talking-12-dance-moves.en.png":
/*!*********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/talking-12-dance-moves.en.png ***!
  \*********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/talking-12-dance-moves.en.1b3bb3d38f8046cd8009.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/talking-13-ask-and-answer.en.png":
/*!************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/talking-13-ask-and-answer.en.png ***!
  \************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/talking-13-ask-and-answer.en.117680f5f35f92e789ca.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/talking-2-choose-sprite.LTR.png":
/*!***********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/talking-2-choose-sprite.LTR.png ***!
  \***********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/talking-2-choose-sprite.LTR.4df9667fc8897a9f2db9.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/talking-3-say-something.en.png":
/*!**********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/talking-3-say-something.en.png ***!
  \**********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/talking-3-say-something.en.8e5a33f8b13b50ff97fd.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/talking-4-choose-backdrop.LTR.png":
/*!*************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/talking-4-choose-backdrop.LTR.png ***!
  \*************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/talking-4-choose-backdrop.LTR.c385289b09544e8a7b41.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/talking-5-switch-backdrop.en.png":
/*!************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/talking-5-switch-backdrop.en.png ***!
  \************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/talking-5-switch-backdrop.en.c7363f8f519058137a82.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/talking-6-choose-another-sprite.LTR.png":
/*!*******************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/talking-6-choose-another-sprite.LTR.png ***!
  \*******************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/talking-6-choose-another-sprite.LTR.4dceca5b04bb0a456575.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/talking-7-move-around.en.png":
/*!********************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/talking-7-move-around.en.png ***!
  \********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/talking-7-move-around.en.bdf093898c6856057f59.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/talking-8-choose-another-backdrop.LTR.png":
/*!*********************************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/talking-8-choose-another-backdrop.LTR.png ***!
  \*********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/talking-8-choose-another-backdrop.LTR.165acba7399c4792dd61.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/talking-9-animate.en.png":
/*!****************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/talking-9-animate.en.png ***!
  \****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/talking-9-animate.en.9ab9feb3f9d4449ac2de.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/video-add-extension.en.gif":
/*!******************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/video-add-extension.en.gif ***!
  \******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/video-add-extension.en.3cbbce5839962de901c1.gif";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/video-animate.en.png":
/*!************************************************************!*\
  !*** ./src/lib/libraries/decks/steps/video-animate.en.png ***!
  \************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/video-animate.en.ae21fb5998a430548e7f.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/video-pet.en.png":
/*!********************************************************!*\
  !*** ./src/lib/libraries/decks/steps/video-pet.en.png ***!
  \********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/video-pet.en.12a52e7ae4a1310fa605.png";

/***/ }),

/***/ "./src/lib/libraries/decks/steps/video-pop.en.png":
/*!********************************************************!*\
  !*** ./src/lib/libraries/decks/steps/video-pop.en.png ***!
  \********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/video-pop.en.d1b897c44a090b02ae09.png";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/add-backdrop.jpg":
/*!*************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/add-backdrop.jpg ***!
  \*************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/add-backdrop.3d71dd48613895c4ed9d.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/add-effects.jpg":
/*!************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/add-effects.jpg ***!
  \************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/add-effects.316864c7b28097124b92.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/add-sprite.jpg":
/*!***********************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/add-sprite.jpg ***!
  \***********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/add-sprite.602d48da2d064c459699.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/animate-a-character.jpg":
/*!********************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/animate-a-character.jpg ***!
  \********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/animate-a-character.9d72f82fa6dbcfca230a.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/animate-a-name.jpg":
/*!***************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/animate-a-name.jpg ***!
  \***************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/animate-a-name.d17af710c766436e3cce.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/animate-sprite.jpg":
/*!***************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/animate-sprite.jpg ***!
  \***************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/animate-sprite.ae69452028161eddf7a6.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/cartoon-network.jpg":
/*!****************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/cartoon-network.jpg ***!
  \****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/cartoon-network.963ae0ec26486c12da2f.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/change-size.jpg":
/*!************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/change-size.jpg ***!
  \************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/change-size.25db5e5bcc09e8b973e5.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/chase-game.jpg":
/*!***********************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/chase-game.jpg ***!
  \***********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/chase-game.968d91edff114957b894.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/code-a-cartoon.jpg":
/*!***************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/code-a-cartoon.jpg ***!
  \***************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/code-a-cartoon.a6592ba549a17e9afeaa.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/getting-started-asl.png":
/*!********************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/getting-started-asl.png ***!
  \********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/getting-started-asl.76911fb8f3dea25e9ed9.png";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/getting-started.jpg":
/*!****************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/getting-started.jpg ***!
  \****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/getting-started.2d87300fabb15fd7c2ef.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/glide-around.jpg":
/*!*************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/glide-around.jpg ***!
  \*************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/glide-around.a3e2db68a0243f03e751.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/hide-and-show.jpg":
/*!**************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/hide-and-show.jpg ***!
  \**************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/hide-and-show.ecd34a51965de9cc31cf.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/imagine.jpg":
/*!********************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/imagine.jpg ***!
  \********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/imagine.c50860fc8c66731a66ce.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/make-it-fly.jpg":
/*!************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/make-it-fly.jpg ***!
  \************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/make-it-fly.964ebf18d6afc9069f92.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/make-music.jpg":
/*!***********************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/make-music.jpg ***!
  \***********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/make-music.133c58ac17103d7221de.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/move-arrow-keys.jpg":
/*!****************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/move-arrow-keys.jpg ***!
  \****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/move-arrow-keys.d2d2931bdedce06edff2.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/pong.jpg":
/*!*****************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/pong.jpg ***!
  \*****************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/pong.48845e5afc905e2ebbd0.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/pop-game.jpg":
/*!*********************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/pop-game.jpg ***!
  \*********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/pop-game.6a559591c59185e10a44.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/record-a-sound.jpg":
/*!***************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/record-a-sound.jpg ***!
  \***************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/record-a-sound.723302d314c4ed6c4459.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/spin.jpg":
/*!*****************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/spin.jpg ***!
  \*****************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/spin.b2e37e698b1672b97067.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/talking.png":
/*!********************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/talking.png ***!
  \********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/talking.93629e2fcf65ceb36972.png";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/tell-a-story.jpg":
/*!*************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/tell-a-story.jpg ***!
  \*************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/tell-a-story.6d971205e4e09bbc704e.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/text-to-speech.jpg":
/*!***************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/text-to-speech.jpg ***!
  \***************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/text-to-speech.6c1e56fd6b1c5ba7fb7d.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/video-sensing.jpg":
/*!**************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/video-sensing.jpg ***!
  \**************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/assets/video-sensing.47a31ffe10589efbb521.jpg";

/***/ })

}]);
//# sourceMappingURL=tutorial-cards.a8e1cb281e263ecf7871.js.map