define([], function() {
    return {
        "height": 20,
        "player": null,
        "stairs": [{
            "id": 915,
            "type": {
                "symbol": "^",
                "passable": true,
                "description": "an upward staircase",
                "classes": ["stairs", "up"]
            },
            "location": {
                "x": 14,
                "y": 12
            },
            "isVisible": false,
            "isFogged": true
        }, {
            "id": 916,
            "type": {
                "symbol": "v",
                "passable": true,
                "description": "a downward staircase",
                "classes": ["stairs", "down"]
            },
            "location": {
                "x": 6,
                "y": 6
            },
            "isVisible": false,
            "isFogged": true
        }],
        "rooms": [{
            "height": 6,
            "width": 6,
            "staircases": [{
                "id": 915,
                "type": {
                    "symbol": "^",
                    "passable": true,
                    "description": "an upward staircase",
                    "classes": ["stairs", "up"]
                },
                "location": {
                    "x": 14,
                    "y": 12
                },
                "isVisible": false,
                "isFogged": true
            }],
            "tiles": [
                [{
                    "id": 535,
                    "type": {
                        "symbol": ".",
                        "passable": true,
                        "description": "an empty void",
                        "classes": ["blank"]
                    },
                    "location": {
                        "x": 11,
                        "y": 10
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 536,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 12,
                        "y": 10
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 537,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 13,
                        "y": 10
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 538,
                    "type": {
                        "symbol": ".",
                        "passable": true,
                        "description": "an empty void",
                        "classes": ["blank"]
                    },
                    "location": {
                        "x": 14,
                        "y": 10
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 539,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 15,
                        "y": 10
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 540,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 16,
                        "y": 10
                    },
                    "isVisible": false,
                    "isFogged": true
                }],
                [{
                    "id": 541,
                    "type": {
                        "symbol": ".",
                        "passable": true,
                        "description": "an empty void",
                        "classes": ["blank"]
                    },
                    "location": {
                        "x": 11,
                        "y": 11
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 542,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 12,
                        "y": 11
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 543,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 13,
                        "y": 11
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "className": "Door",
                    "resultsMessage": "",
                    "isOpenable": true,
                    "id": 572,
                    "type": {
                        "symbol": "D",
                        "passable": false,
                        "description": "a closed door",
                        "classes": ["door", "closed"]
                    },
                    "location": {
                        "x": 14,
                        "y": 11
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 545,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 15,
                        "y": 11
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 546,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 16,
                        "y": 11
                    },
                    "isVisible": false,
                    "isFogged": true
                }],
                [{
                    "id": 547,
                    "type": {
                        "symbol": ".",
                        "passable": true,
                        "description": "an empty void",
                        "classes": ["blank"]
                    },
                    "location": {
                        "x": 11,
                        "y": 12
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 548,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 12,
                        "y": 12
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 549,
                    "type": {
                        "symbol": "_",
                        "passable": true,
                        "description": "an empty, floored space",
                        "classes": ["floor"]
                    },
                    "location": {
                        "x": 13,
                        "y": 12
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 915,
                    "type": {
                        "symbol": "^",
                        "passable": true,
                        "description": "an upward staircase",
                        "classes": ["stairs", "up"]
                    },
                    "location": {
                        "x": 14,
                        "y": 12
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 551,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 15,
                        "y": 12
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 552,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 16,
                        "y": 12
                    },
                    "isVisible": false,
                    "isFogged": true
                }],
                [{
                    "id": 553,
                    "type": {
                        "symbol": ".",
                        "passable": true,
                        "description": "an empty void",
                        "classes": ["blank"]
                    },
                    "location": {
                        "x": 11,
                        "y": 13
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 554,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 12,
                        "y": 13
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "className": "Chest",
                    "inventory": [],
                    "isOpenable": true,
                    "id": 573,
                    "type": {
                        "symbol": "Ç",
                        "passable": false,
                        "description": "a small wooden chest",
                        "classes": ["chest", "closed"]
                    },
                    "location": {
                        "x": 13,
                        "y": 13
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 556,
                    "type": {
                        "symbol": "_",
                        "passable": true,
                        "description": "an empty, floored space",
                        "classes": ["floor"]
                    },
                    "location": {
                        "x": 14,
                        "y": 13
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 557,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 15,
                        "y": 13
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 558,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 16,
                        "y": 13
                    },
                    "isVisible": false,
                    "isFogged": true
                }],
                [{
                    "id": 559,
                    "type": {
                        "symbol": ".",
                        "passable": true,
                        "description": "an empty void",
                        "classes": ["blank"]
                    },
                    "location": {
                        "x": 11,
                        "y": 14
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 560,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 12,
                        "y": 14
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 561,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 13,
                        "y": 14
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "className": "Door",
                    "resultsMessage": "",
                    "isOpenable": true,
                    "id": 571,
                    "type": {
                        "symbol": "D",
                        "passable": false,
                        "description": "a closed door",
                        "classes": ["door", "closed"]
                    },
                    "location": {
                        "x": 14,
                        "y": 14
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 563,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 15,
                        "y": 14
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 564,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 16,
                        "y": 14
                    },
                    "isVisible": false,
                    "isFogged": true
                }],
                [{
                    "id": 565,
                    "type": {
                        "symbol": ".",
                        "passable": true,
                        "description": "an empty void",
                        "classes": ["blank"]
                    },
                    "location": {
                        "x": 11,
                        "y": 15
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 566,
                    "type": {
                        "symbol": ".",
                        "passable": true,
                        "description": "an empty void",
                        "classes": ["blank"]
                    },
                    "location": {
                        "x": 12,
                        "y": 15
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 567,
                    "type": {
                        "symbol": ".",
                        "passable": true,
                        "description": "an empty void",
                        "classes": ["blank"]
                    },
                    "location": {
                        "x": 13,
                        "y": 15
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 568,
                    "type": {
                        "symbol": ".",
                        "passable": true,
                        "description": "an empty void",
                        "classes": ["blank"]
                    },
                    "location": {
                        "x": 14,
                        "y": 15
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 569,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 15,
                        "y": 15
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 570,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 16,
                        "y": 15
                    },
                    "isVisible": false,
                    "isFogged": true
                }]
            ],
            "doors": [{
                "className": "Door",
                "resultsMessage": "",
                "isOpenable": true,
                "id": 571,
                "type": {
                    "symbol": "D",
                    "passable": false,
                    "description": "a closed door",
                    "classes": ["door", "closed"]
                },
                "location": {
                    "x": 14,
                    "y": 14
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "className": "Door",
                "resultsMessage": "",
                "isOpenable": true,
                "id": 572,
                "type": {
                    "symbol": "D",
                    "passable": false,
                    "description": "a closed door",
                    "classes": ["door", "closed"]
                },
                "location": {
                    "x": 14,
                    "y": 11
                },
                "isVisible": false,
                "isFogged": true
            }],
            "chests": [],
            "chestChance": 0.5,
            "tileFactory": {},
            "id": 3,
            "location": {
                "x": 11,
                "y": 10
            }
        }, {
            "height": 8,
            "width": 9,
            "staircases": [{
                "id": 916,
                "type": {
                    "symbol": "v",
                    "passable": true,
                    "description": "a downward staircase",
                    "classes": ["stairs", "down"]
                },
                "location": {
                    "x": 6,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }],
            "tiles": [
                [{
                    "id": 840,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 1,
                        "y": 3
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 841,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 2,
                        "y": 3
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 842,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 3,
                        "y": 3
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 843,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 4,
                        "y": 3
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 844,
                    "type": {
                        "symbol": ".",
                        "passable": true,
                        "description": "an empty void",
                        "classes": ["blank"]
                    },
                    "location": {
                        "x": 5,
                        "y": 3
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 845,
                    "type": {
                        "symbol": ".",
                        "passable": true,
                        "description": "an empty void",
                        "classes": ["blank"]
                    },
                    "location": {
                        "x": 6,
                        "y": 3
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 846,
                    "type": {
                        "symbol": ".",
                        "passable": true,
                        "description": "an empty void",
                        "classes": ["blank"]
                    },
                    "location": {
                        "x": 7,
                        "y": 3
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 847,
                    "type": {
                        "symbol": ".",
                        "passable": true,
                        "description": "an empty void",
                        "classes": ["blank"]
                    },
                    "location": {
                        "x": 8,
                        "y": 3
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 848,
                    "type": {
                        "symbol": ".",
                        "passable": true,
                        "description": "an empty void",
                        "classes": ["blank"]
                    },
                    "location": {
                        "x": 9,
                        "y": 3
                    },
                    "isVisible": false,
                    "isFogged": true
                }],
                [{
                    "id": 849,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 1,
                        "y": 4
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 850,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 2,
                        "y": 4
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 851,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 3,
                        "y": 4
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 852,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 4,
                        "y": 4
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "className": "Door",
                    "resultsMessage": "",
                    "isOpenable": true,
                    "id": 912,
                    "type": {
                        "symbol": "D",
                        "passable": false,
                        "description": "a closed door",
                        "classes": ["door", "closed"]
                    },
                    "location": {
                        "x": 5,
                        "y": 4
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 854,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 6,
                        "y": 4
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 855,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 7,
                        "y": 4
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 856,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 8,
                        "y": 4
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 857,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 9,
                        "y": 4
                    },
                    "isVisible": false,
                    "isFogged": true
                }],
                [{
                    "id": 858,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 1,
                        "y": 5
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 859,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 2,
                        "y": 5
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 860,
                    "type": {
                        "symbol": "_",
                        "passable": true,
                        "description": "an empty, floored space",
                        "classes": ["floor"]
                    },
                    "location": {
                        "x": 3,
                        "y": 5
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 861,
                    "type": {
                        "symbol": "_",
                        "passable": true,
                        "description": "an empty, floored space",
                        "classes": ["floor"]
                    },
                    "location": {
                        "x": 4,
                        "y": 5
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 862,
                    "type": {
                        "symbol": "_",
                        "passable": true,
                        "description": "an empty, floored space",
                        "classes": ["floor"]
                    },
                    "location": {
                        "x": 5,
                        "y": 5
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 863,
                    "type": {
                        "symbol": "_",
                        "passable": true,
                        "description": "an empty, floored space",
                        "classes": ["floor"]
                    },
                    "location": {
                        "x": 6,
                        "y": 5
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 864,
                    "type": {
                        "symbol": "_",
                        "passable": true,
                        "description": "an empty, floored space",
                        "classes": ["floor"]
                    },
                    "location": {
                        "x": 7,
                        "y": 5
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 865,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 8,
                        "y": 5
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 866,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 9,
                        "y": 5
                    },
                    "isVisible": false,
                    "isFogged": true
                }],
                [{
                    "id": 867,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 1,
                        "y": 6
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 868,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 2,
                        "y": 6
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 869,
                    "type": {
                        "symbol": "_",
                        "passable": true,
                        "description": "an empty, floored space",
                        "classes": ["floor"]
                    },
                    "location": {
                        "x": 3,
                        "y": 6
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "className": "Chest",
                    "inventory": [],
                    "isOpenable": true,
                    "id": 914,
                    "type": {
                        "symbol": "Ç",
                        "passable": false,
                        "description": "a small wooden chest",
                        "classes": ["chest", "closed"]
                    },
                    "location": {
                        "x": 4,
                        "y": 6
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 871,
                    "type": {
                        "symbol": "_",
                        "passable": true,
                        "description": "an empty, floored space",
                        "classes": ["floor"]
                    },
                    "location": {
                        "x": 5,
                        "y": 6
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 916,
                    "type": {
                        "symbol": "v",
                        "passable": true,
                        "description": "a downward staircase",
                        "classes": ["stairs", "down"]
                    },
                    "location": {
                        "x": 6,
                        "y": 6
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 873,
                    "type": {
                        "symbol": "_",
                        "passable": true,
                        "description": "an empty, floored space",
                        "classes": ["floor"]
                    },
                    "location": {
                        "x": 7,
                        "y": 6
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "className": "Door",
                    "resultsMessage": "",
                    "isOpenable": true,
                    "id": 913,
                    "type": {
                        "symbol": "D",
                        "passable": false,
                        "description": "a closed door",
                        "classes": ["door", "closed"]
                    },
                    "location": {
                        "x": 8,
                        "y": 6
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 875,
                    "type": {
                        "symbol": ".",
                        "passable": true,
                        "description": "an empty void",
                        "classes": ["blank"]
                    },
                    "location": {
                        "x": 9,
                        "y": 6
                    },
                    "isVisible": false,
                    "isFogged": true
                }],
                [{
                    "id": 876,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 1,
                        "y": 7
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 877,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 2,
                        "y": 7
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 878,
                    "type": {
                        "symbol": "_",
                        "passable": true,
                        "description": "an empty, floored space",
                        "classes": ["floor"]
                    },
                    "location": {
                        "x": 3,
                        "y": 7
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 879,
                    "type": {
                        "symbol": "_",
                        "passable": true,
                        "description": "an empty, floored space",
                        "classes": ["floor"]
                    },
                    "location": {
                        "x": 4,
                        "y": 7
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 880,
                    "type": {
                        "symbol": "_",
                        "passable": true,
                        "description": "an empty, floored space",
                        "classes": ["floor"]
                    },
                    "location": {
                        "x": 5,
                        "y": 7
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 881,
                    "type": {
                        "symbol": "_",
                        "passable": true,
                        "description": "an empty, floored space",
                        "classes": ["floor"]
                    },
                    "location": {
                        "x": 6,
                        "y": 7
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 882,
                    "type": {
                        "symbol": "_",
                        "passable": true,
                        "description": "an empty, floored space",
                        "classes": ["floor"]
                    },
                    "location": {
                        "x": 7,
                        "y": 7
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 883,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 8,
                        "y": 7
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 884,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 9,
                        "y": 7
                    },
                    "isVisible": false,
                    "isFogged": true
                }],
                [{
                    "id": 885,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 1,
                        "y": 8
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 886,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 2,
                        "y": 8
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 887,
                    "type": {
                        "symbol": "_",
                        "passable": true,
                        "description": "an empty, floored space",
                        "classes": ["floor"]
                    },
                    "location": {
                        "x": 3,
                        "y": 8
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 888,
                    "type": {
                        "symbol": "_",
                        "passable": true,
                        "description": "an empty, floored space",
                        "classes": ["floor"]
                    },
                    "location": {
                        "x": 4,
                        "y": 8
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 889,
                    "type": {
                        "symbol": "_",
                        "passable": true,
                        "description": "an empty, floored space",
                        "classes": ["floor"]
                    },
                    "location": {
                        "x": 5,
                        "y": 8
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 890,
                    "type": {
                        "symbol": "_",
                        "passable": true,
                        "description": "an empty, floored space",
                        "classes": ["floor"]
                    },
                    "location": {
                        "x": 6,
                        "y": 8
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 891,
                    "type": {
                        "symbol": "_",
                        "passable": true,
                        "description": "an empty, floored space",
                        "classes": ["floor"]
                    },
                    "location": {
                        "x": 7,
                        "y": 8
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 892,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 8,
                        "y": 8
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 893,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 9,
                        "y": 8
                    },
                    "isVisible": false,
                    "isFogged": true
                }],
                [{
                    "id": 894,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 1,
                        "y": 9
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 895,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 2,
                        "y": 9
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 896,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 3,
                        "y": 9
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 897,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 4,
                        "y": 9
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 898,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 5,
                        "y": 9
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 899,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 6,
                        "y": 9
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 900,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 7,
                        "y": 9
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 901,
                    "type": {
                        "symbol": "#",
                        "passable": false,
                        "description": "a smoothed stone wall",
                        "classes": ["wall"]
                    },
                    "location": {
                        "x": 8,
                        "y": 9
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 902,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 9,
                        "y": 9
                    },
                    "isVisible": false,
                    "isFogged": true
                }],
                [{
                    "id": 903,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 1,
                        "y": 10
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 904,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 2,
                        "y": 10
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 905,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 3,
                        "y": 10
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 906,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 4,
                        "y": 10
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 907,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 5,
                        "y": 10
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 908,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 6,
                        "y": 10
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 909,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 7,
                        "y": 10
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 910,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 8,
                        "y": 10
                    },
                    "isVisible": false,
                    "isFogged": true
                }, {
                    "id": 911,
                    "type": {
                        "symbol": "*",
                        "passable": false,
                        "description": "a natural stone wall",
                        "classes": ["wall", "natural"]
                    },
                    "location": {
                        "x": 9,
                        "y": 10
                    },
                    "isVisible": false,
                    "isFogged": true
                }]
            ],
            "doors": [{
                "className": "Door",
                "resultsMessage": "",
                "isOpenable": true,
                "id": 912,
                "type": {
                    "symbol": "D",
                    "passable": false,
                    "description": "a closed door",
                    "classes": ["door", "closed"]
                },
                "location": {
                    "x": 5,
                    "y": 4
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "className": "Door",
                "resultsMessage": "",
                "isOpenable": true,
                "id": 913,
                "type": {
                    "symbol": "D",
                    "passable": false,
                    "description": "a closed door",
                    "classes": ["door", "closed"]
                },
                "location": {
                    "x": 8,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }],
            "chests": [],
            "chestChance": 0.5,
            "tileFactory": {},
            "id": 9,
            "location": {
                "x": 1,
                "y": 3
            }
        }],
        "tiles": [
            [{
                "id": 0,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 0,
                    "y": 0
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 1,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 1,
                    "y": 0
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 2,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 2,
                    "y": 0
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 3,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 3,
                    "y": 0
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 4,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 4,
                    "y": 0
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 5,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 5,
                    "y": 0
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 6,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 6,
                    "y": 0
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 7,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 7,
                    "y": 0
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 8,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 8,
                    "y": 0
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 9,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 9,
                    "y": 0
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 10,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 10,
                    "y": 0
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 11,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 11,
                    "y": 0
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 12,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 12,
                    "y": 0
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 13,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 13,
                    "y": 0
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 14,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 14,
                    "y": 0
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 15,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 15,
                    "y": 0
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 16,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 16,
                    "y": 0
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 17,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 17,
                    "y": 0
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 18,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 18,
                    "y": 0
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 19,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 19,
                    "y": 0
                },
                "isVisible": false,
                "isFogged": true
            }],
            [{
                "id": 20,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 0,
                    "y": 1
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 21,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 1,
                    "y": 1
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 22,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 2,
                    "y": 1
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 23,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 3,
                    "y": 1
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 24,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 4,
                    "y": 1
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 25,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 5,
                    "y": 1
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 26,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 6,
                    "y": 1
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 27,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 7,
                    "y": 1
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 28,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 8,
                    "y": 1
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 29,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 9,
                    "y": 1
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 30,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 10,
                    "y": 1
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 31,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 11,
                    "y": 1
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 32,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 12,
                    "y": 1
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 33,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 13,
                    "y": 1
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 34,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 14,
                    "y": 1
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 35,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 15,
                    "y": 1
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 36,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 16,
                    "y": 1
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 37,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 17,
                    "y": 1
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 38,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 18,
                    "y": 1
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 39,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 19,
                    "y": 1
                },
                "isVisible": false,
                "isFogged": true
            }],
            [{
                "id": 40,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 0,
                    "y": 2
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 41,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 1,
                    "y": 2
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 42,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 2,
                    "y": 2
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 43,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 3,
                    "y": 2
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 44,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 4,
                    "y": 2
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 45,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 5,
                    "y": 2
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 46,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 6,
                    "y": 2
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 47,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 7,
                    "y": 2
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 48,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 8,
                    "y": 2
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 49,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 9,
                    "y": 2
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 50,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 10,
                    "y": 2
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 51,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 11,
                    "y": 2
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 52,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 12,
                    "y": 2
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 53,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 13,
                    "y": 2
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 54,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 14,
                    "y": 2
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 55,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 15,
                    "y": 2
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 56,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 16,
                    "y": 2
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 57,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 17,
                    "y": 2
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 58,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 18,
                    "y": 2
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 59,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 19,
                    "y": 2
                },
                "isVisible": false,
                "isFogged": true
            }],
            [{
                "id": 60,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 0,
                    "y": 3
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 840,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 1,
                    "y": 3
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 841,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 2,
                    "y": 3
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 842,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 3,
                    "y": 3
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 843,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 4,
                    "y": 3
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 977,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 5,
                    "y": 3
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 976,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 6,
                    "y": 3
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 975,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 7,
                    "y": 3
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 974,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 8,
                    "y": 3
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 973,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 9,
                    "y": 3
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 972,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 10,
                    "y": 3
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 971,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 11,
                    "y": 3
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 946,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 12,
                    "y": 3
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 947,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 13,
                    "y": 3
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 948,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 14,
                    "y": 3
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 75,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 15,
                    "y": 3
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 76,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 16,
                    "y": 3
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 77,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 17,
                    "y": 3
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 78,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 18,
                    "y": 3
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 79,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 19,
                    "y": 3
                },
                "isVisible": false,
                "isFogged": true
            }],
            [{
                "id": 80,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 0,
                    "y": 4
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 849,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 1,
                    "y": 4
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 850,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 2,
                    "y": 4
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 851,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 3,
                    "y": 4
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 852,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 4,
                    "y": 4
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "className": "Door",
                "resultsMessage": "",
                "isOpenable": true,
                "id": 912,
                "type": {
                    "symbol": "D",
                    "passable": false,
                    "description": "a closed door",
                    "classes": ["door", "closed"]
                },
                "location": {
                    "x": 5,
                    "y": 4
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 854,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 6,
                    "y": 4
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 855,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 7,
                    "y": 4
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 856,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 8,
                    "y": 4
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 857,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 9,
                    "y": 4
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 90,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 10,
                    "y": 4
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 970,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 11,
                    "y": 4
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 92,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 12,
                    "y": 4
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 93,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 13,
                    "y": 4
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 949,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 14,
                    "y": 4
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 95,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 15,
                    "y": 4
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 96,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 16,
                    "y": 4
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 97,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 17,
                    "y": 4
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 98,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 18,
                    "y": 4
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 99,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 19,
                    "y": 4
                },
                "isVisible": false,
                "isFogged": true
            }],
            [{
                "id": 100,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 0,
                    "y": 5
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 858,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 1,
                    "y": 5
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 859,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 2,
                    "y": 5
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 860,
                "type": {
                    "symbol": "_",
                    "passable": true,
                    "description": "an empty, floored space",
                    "classes": ["floor"]
                },
                "location": {
                    "x": 3,
                    "y": 5
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 861,
                "type": {
                    "symbol": "_",
                    "passable": true,
                    "description": "an empty, floored space",
                    "classes": ["floor"]
                },
                "location": {
                    "x": 4,
                    "y": 5
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 862,
                "type": {
                    "symbol": "_",
                    "passable": true,
                    "description": "an empty, floored space",
                    "classes": ["floor"]
                },
                "location": {
                    "x": 5,
                    "y": 5
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 863,
                "type": {
                    "symbol": "_",
                    "passable": true,
                    "description": "an empty, floored space",
                    "classes": ["floor"]
                },
                "location": {
                    "x": 6,
                    "y": 5
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 864,
                "type": {
                    "symbol": "_",
                    "passable": true,
                    "description": "an empty, floored space",
                    "classes": ["floor"]
                },
                "location": {
                    "x": 7,
                    "y": 5
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 865,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 8,
                    "y": 5
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 866,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 9,
                    "y": 5
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 110,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 10,
                    "y": 5
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 969,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 11,
                    "y": 5
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 112,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 12,
                    "y": 5
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 113,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 13,
                    "y": 5
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 950,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 14,
                    "y": 5
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 115,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 15,
                    "y": 5
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 116,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 16,
                    "y": 5
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 117,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 17,
                    "y": 5
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 118,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 18,
                    "y": 5
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 119,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 19,
                    "y": 5
                },
                "isVisible": false,
                "isFogged": true
            }],
            [{
                "id": 120,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 0,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 867,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 1,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 868,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 2,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 869,
                "type": {
                    "symbol": "_",
                    "passable": true,
                    "description": "an empty, floored space",
                    "classes": ["floor"]
                },
                "location": {
                    "x": 3,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "className": "Chest",
                "inventory": [],
                "isOpenable": true,
                "id": 914,
                "type": {
                    "symbol": "Ç",
                    "passable": false,
                    "description": "a small wooden chest",
                    "classes": ["chest", "closed"]
                },
                "location": {
                    "x": 4,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 871,
                "type": {
                    "symbol": "_",
                    "passable": true,
                    "description": "an empty, floored space",
                    "classes": ["floor"]
                },
                "location": {
                    "x": 5,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 916,
                "type": {
                    "symbol": "v",
                    "passable": true,
                    "description": "a downward staircase",
                    "classes": ["stairs", "down"]
                },
                "location": {
                    "x": 6,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 873,
                "type": {
                    "symbol": "_",
                    "passable": true,
                    "description": "an empty, floored space",
                    "classes": ["floor"]
                },
                "location": {
                    "x": 7,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "className": "Door",
                "resultsMessage": "",
                "isOpenable": true,
                "id": 913,
                "type": {
                    "symbol": "D",
                    "passable": false,
                    "description": "a closed door",
                    "classes": ["door", "closed"]
                },
                "location": {
                    "x": 8,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 992,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 9,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 991,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 10,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 990,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 11,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 132,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 12,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 133,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 13,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 951,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 14,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 135,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 15,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 136,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 16,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 137,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 17,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 138,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 18,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 139,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 19,
                    "y": 6
                },
                "isVisible": false,
                "isFogged": true
            }],
            [{
                "id": 140,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 0,
                    "y": 7
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 876,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 1,
                    "y": 7
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 877,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 2,
                    "y": 7
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 878,
                "type": {
                    "symbol": "_",
                    "passable": true,
                    "description": "an empty, floored space",
                    "classes": ["floor"]
                },
                "location": {
                    "x": 3,
                    "y": 7
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 879,
                "type": {
                    "symbol": "_",
                    "passable": true,
                    "description": "an empty, floored space",
                    "classes": ["floor"]
                },
                "location": {
                    "x": 4,
                    "y": 7
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 880,
                "type": {
                    "symbol": "_",
                    "passable": true,
                    "description": "an empty, floored space",
                    "classes": ["floor"]
                },
                "location": {
                    "x": 5,
                    "y": 7
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 881,
                "type": {
                    "symbol": "_",
                    "passable": true,
                    "description": "an empty, floored space",
                    "classes": ["floor"]
                },
                "location": {
                    "x": 6,
                    "y": 7
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 882,
                "type": {
                    "symbol": "_",
                    "passable": true,
                    "description": "an empty, floored space",
                    "classes": ["floor"]
                },
                "location": {
                    "x": 7,
                    "y": 7
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 883,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 8,
                    "y": 7
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 884,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 9,
                    "y": 7
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 150,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 10,
                    "y": 7
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 989,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 11,
                    "y": 7
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 152,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 12,
                    "y": 7
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 153,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 13,
                    "y": 7
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 952,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 14,
                    "y": 7
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 155,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 15,
                    "y": 7
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 156,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 16,
                    "y": 7
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 157,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 17,
                    "y": 7
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 158,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 18,
                    "y": 7
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 159,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 19,
                    "y": 7
                },
                "isVisible": false,
                "isFogged": true
            }],
            [{
                "id": 160,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 0,
                    "y": 8
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 885,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 1,
                    "y": 8
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 886,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 2,
                    "y": 8
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 887,
                "type": {
                    "symbol": "_",
                    "passable": true,
                    "description": "an empty, floored space",
                    "classes": ["floor"]
                },
                "location": {
                    "x": 3,
                    "y": 8
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 888,
                "type": {
                    "symbol": "_",
                    "passable": true,
                    "description": "an empty, floored space",
                    "classes": ["floor"]
                },
                "location": {
                    "x": 4,
                    "y": 8
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 889,
                "type": {
                    "symbol": "_",
                    "passable": true,
                    "description": "an empty, floored space",
                    "classes": ["floor"]
                },
                "location": {
                    "x": 5,
                    "y": 8
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 890,
                "type": {
                    "symbol": "_",
                    "passable": true,
                    "description": "an empty, floored space",
                    "classes": ["floor"]
                },
                "location": {
                    "x": 6,
                    "y": 8
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 891,
                "type": {
                    "symbol": "_",
                    "passable": true,
                    "description": "an empty, floored space",
                    "classes": ["floor"]
                },
                "location": {
                    "x": 7,
                    "y": 8
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 892,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 8,
                    "y": 8
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 893,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 9,
                    "y": 8
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 170,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 10,
                    "y": 8
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 988,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 11,
                    "y": 8
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 172,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 12,
                    "y": 8
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 173,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 13,
                    "y": 8
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 953,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 14,
                    "y": 8
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 175,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 15,
                    "y": 8
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 176,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 16,
                    "y": 8
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 177,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 17,
                    "y": 8
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 178,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 18,
                    "y": 8
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 179,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 19,
                    "y": 8
                },
                "isVisible": false,
                "isFogged": true
            }],
            [{
                "id": 180,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 0,
                    "y": 9
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 894,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 1,
                    "y": 9
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 895,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 2,
                    "y": 9
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 896,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 3,
                    "y": 9
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 897,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 4,
                    "y": 9
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 898,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 5,
                    "y": 9
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 899,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 6,
                    "y": 9
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 900,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 7,
                    "y": 9
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 901,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 8,
                    "y": 9
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 902,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 9,
                    "y": 9
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 190,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 10,
                    "y": 9
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 987,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 11,
                    "y": 9
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 192,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 12,
                    "y": 9
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 193,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 13,
                    "y": 9
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 954,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 14,
                    "y": 9
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 195,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 15,
                    "y": 9
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 196,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 16,
                    "y": 9
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 197,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 17,
                    "y": 9
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 198,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 18,
                    "y": 9
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 199,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 19,
                    "y": 9
                },
                "isVisible": false,
                "isFogged": true
            }],
            [{
                "id": 200,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 0,
                    "y": 10
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 903,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 1,
                    "y": 10
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 904,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 2,
                    "y": 10
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 905,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 3,
                    "y": 10
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 906,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 4,
                    "y": 10
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 907,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 5,
                    "y": 10
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 908,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 6,
                    "y": 10
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 909,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 7,
                    "y": 10
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 910,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 8,
                    "y": 10
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 911,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 9,
                    "y": 10
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 210,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 10,
                    "y": 10
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 986,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 11,
                    "y": 10
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 536,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 12,
                    "y": 10
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 537,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 13,
                    "y": 10
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 955,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 14,
                    "y": 10
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 539,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 15,
                    "y": 10
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 540,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 16,
                    "y": 10
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 217,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 17,
                    "y": 10
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 218,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 18,
                    "y": 10
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 219,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 19,
                    "y": 10
                },
                "isVisible": false,
                "isFogged": true
            }],
            [{
                "id": 220,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 0,
                    "y": 11
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 221,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 1,
                    "y": 11
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 222,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 2,
                    "y": 11
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 223,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 3,
                    "y": 11
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 224,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 4,
                    "y": 11
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 225,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 5,
                    "y": 11
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 226,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 6,
                    "y": 11
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 227,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 7,
                    "y": 11
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 228,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 8,
                    "y": 11
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 229,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 9,
                    "y": 11
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 230,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 10,
                    "y": 11
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 985,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 11,
                    "y": 11
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 542,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 12,
                    "y": 11
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 543,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 13,
                    "y": 11
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "className": "Door",
                "resultsMessage": "",
                "isOpenable": true,
                "id": 572,
                "type": {
                    "symbol": "D",
                    "passable": false,
                    "description": "a closed door",
                    "classes": ["door", "closed"]
                },
                "location": {
                    "x": 14,
                    "y": 11
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 545,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 15,
                    "y": 11
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 546,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 16,
                    "y": 11
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 237,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 17,
                    "y": 11
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 238,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 18,
                    "y": 11
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 239,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 19,
                    "y": 11
                },
                "isVisible": false,
                "isFogged": true
            }],
            [{
                "id": 240,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 0,
                    "y": 12
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 241,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 1,
                    "y": 12
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 242,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 2,
                    "y": 12
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 243,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 3,
                    "y": 12
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 244,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 4,
                    "y": 12
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 245,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 5,
                    "y": 12
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 246,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 6,
                    "y": 12
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 247,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 7,
                    "y": 12
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 248,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 8,
                    "y": 12
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 249,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 9,
                    "y": 12
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 250,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 10,
                    "y": 12
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 984,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 11,
                    "y": 12
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 548,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 12,
                    "y": 12
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 549,
                "type": {
                    "symbol": "_",
                    "passable": true,
                    "description": "an empty, floored space",
                    "classes": ["floor"]
                },
                "location": {
                    "x": 13,
                    "y": 12
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 915,
                "type": {
                    "symbol": "^",
                    "passable": true,
                    "description": "an upward staircase",
                    "classes": ["stairs", "up"]
                },
                "location": {
                    "x": 14,
                    "y": 12
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 551,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 15,
                    "y": 12
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 552,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 16,
                    "y": 12
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 257,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 17,
                    "y": 12
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 258,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 18,
                    "y": 12
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 259,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 19,
                    "y": 12
                },
                "isVisible": false,
                "isFogged": true
            }],
            [{
                "id": 260,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 0,
                    "y": 13
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 261,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 1,
                    "y": 13
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 262,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 2,
                    "y": 13
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 263,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 3,
                    "y": 13
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 264,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 4,
                    "y": 13
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 265,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 5,
                    "y": 13
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 266,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 6,
                    "y": 13
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 267,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 7,
                    "y": 13
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 268,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 8,
                    "y": 13
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 269,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 9,
                    "y": 13
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 270,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 10,
                    "y": 13
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 983,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 11,
                    "y": 13
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 554,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 12,
                    "y": 13
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "className": "Chest",
                "inventory": [],
                "isOpenable": true,
                "id": 573,
                "type": {
                    "symbol": "Ç",
                    "passable": false,
                    "description": "a small wooden chest",
                    "classes": ["chest", "closed"]
                },
                "location": {
                    "x": 13,
                    "y": 13
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 556,
                "type": {
                    "symbol": "_",
                    "passable": true,
                    "description": "an empty, floored space",
                    "classes": ["floor"]
                },
                "location": {
                    "x": 14,
                    "y": 13
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 557,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 15,
                    "y": 13
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 558,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 16,
                    "y": 13
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 277,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 17,
                    "y": 13
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 278,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 18,
                    "y": 13
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 279,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 19,
                    "y": 13
                },
                "isVisible": false,
                "isFogged": true
            }],
            [{
                "id": 280,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 0,
                    "y": 14
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 281,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 1,
                    "y": 14
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 282,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 2,
                    "y": 14
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 283,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 3,
                    "y": 14
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 284,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 4,
                    "y": 14
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 285,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 5,
                    "y": 14
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 286,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 6,
                    "y": 14
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 287,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 7,
                    "y": 14
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 288,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 8,
                    "y": 14
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 289,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 9,
                    "y": 14
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 290,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 10,
                    "y": 14
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 982,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 11,
                    "y": 14
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 560,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 12,
                    "y": 14
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 561,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 13,
                    "y": 14
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "className": "Door",
                "resultsMessage": "",
                "isOpenable": true,
                "id": 571,
                "type": {
                    "symbol": "D",
                    "passable": false,
                    "description": "a closed door",
                    "classes": ["door", "closed"]
                },
                "location": {
                    "x": 14,
                    "y": 14
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 563,
                "type": {
                    "symbol": "#",
                    "passable": false,
                    "description": "a smoothed stone wall",
                    "classes": ["wall"]
                },
                "location": {
                    "x": 15,
                    "y": 14
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 564,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 16,
                    "y": 14
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 297,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 17,
                    "y": 14
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 298,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 18,
                    "y": 14
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 299,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 19,
                    "y": 14
                },
                "isVisible": false,
                "isFogged": true
            }],
            [{
                "id": 300,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 0,
                    "y": 15
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 301,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 1,
                    "y": 15
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 302,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 2,
                    "y": 15
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 303,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 3,
                    "y": 15
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 304,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 4,
                    "y": 15
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 305,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 5,
                    "y": 15
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 306,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 6,
                    "y": 15
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 307,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 7,
                    "y": 15
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 308,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 8,
                    "y": 15
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 309,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 9,
                    "y": 15
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 310,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 10,
                    "y": 15
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 981,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 11,
                    "y": 15
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 980,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 12,
                    "y": 15
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 979,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 13,
                    "y": 15
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 978,
                "type": {
                    "symbol": "H",
                    "passable": true,
                    "description": "a hallway",
                    "classes": ["hallway"]
                },
                "location": {
                    "x": 14,
                    "y": 15
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 569,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 15,
                    "y": 15
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 570,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 16,
                    "y": 15
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 317,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 17,
                    "y": 15
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 318,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 18,
                    "y": 15
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 319,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 19,
                    "y": 15
                },
                "isVisible": false,
                "isFogged": true
            }],
            [{
                "id": 320,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 0,
                    "y": 16
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 321,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 1,
                    "y": 16
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 322,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 2,
                    "y": 16
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 323,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 3,
                    "y": 16
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 324,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 4,
                    "y": 16
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 325,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 5,
                    "y": 16
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 326,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 6,
                    "y": 16
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 327,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 7,
                    "y": 16
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 328,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 8,
                    "y": 16
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 329,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 9,
                    "y": 16
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 330,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 10,
                    "y": 16
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 331,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 11,
                    "y": 16
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 332,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 12,
                    "y": 16
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 333,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 13,
                    "y": 16
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 334,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 14,
                    "y": 16
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 335,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 15,
                    "y": 16
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 336,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 16,
                    "y": 16
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 337,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 17,
                    "y": 16
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 338,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 18,
                    "y": 16
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 339,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 19,
                    "y": 16
                },
                "isVisible": false,
                "isFogged": true
            }],
            [{
                "id": 340,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 0,
                    "y": 17
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 341,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 1,
                    "y": 17
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 342,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 2,
                    "y": 17
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 343,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 3,
                    "y": 17
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 344,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 4,
                    "y": 17
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 345,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 5,
                    "y": 17
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 346,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 6,
                    "y": 17
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 347,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 7,
                    "y": 17
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 348,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 8,
                    "y": 17
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 349,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 9,
                    "y": 17
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 350,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 10,
                    "y": 17
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 351,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 11,
                    "y": 17
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 352,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 12,
                    "y": 17
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 353,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 13,
                    "y": 17
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 354,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 14,
                    "y": 17
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 355,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 15,
                    "y": 17
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 356,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 16,
                    "y": 17
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 357,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 17,
                    "y": 17
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 358,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 18,
                    "y": 17
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 359,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 19,
                    "y": 17
                },
                "isVisible": false,
                "isFogged": true
            }],
            [{
                "id": 360,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 0,
                    "y": 18
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 361,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 1,
                    "y": 18
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 362,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 2,
                    "y": 18
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 363,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 3,
                    "y": 18
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 364,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 4,
                    "y": 18
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 365,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 5,
                    "y": 18
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 366,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 6,
                    "y": 18
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 367,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 7,
                    "y": 18
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 368,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 8,
                    "y": 18
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 369,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 9,
                    "y": 18
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 370,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 10,
                    "y": 18
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 371,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 11,
                    "y": 18
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 372,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 12,
                    "y": 18
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 373,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 13,
                    "y": 18
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 374,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 14,
                    "y": 18
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 375,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 15,
                    "y": 18
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 376,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 16,
                    "y": 18
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 377,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 17,
                    "y": 18
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 378,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 18,
                    "y": 18
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 379,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 19,
                    "y": 18
                },
                "isVisible": false,
                "isFogged": true
            }],
            [{
                "id": 380,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 0,
                    "y": 19
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 381,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 1,
                    "y": 19
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 382,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 2,
                    "y": 19
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 383,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 3,
                    "y": 19
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 384,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 4,
                    "y": 19
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 385,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 5,
                    "y": 19
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 386,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 6,
                    "y": 19
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 387,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 7,
                    "y": 19
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 388,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 8,
                    "y": 19
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 389,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 9,
                    "y": 19
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 390,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 10,
                    "y": 19
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 391,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 11,
                    "y": 19
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 392,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 12,
                    "y": 19
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 393,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 13,
                    "y": 19
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 394,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 14,
                    "y": 19
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 395,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 15,
                    "y": 19
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 396,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 16,
                    "y": 19
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 397,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 17,
                    "y": 19
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 398,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 18,
                    "y": 19
                },
                "isVisible": false,
                "isFogged": true
            }, {
                "id": 399,
                "type": {
                    "symbol": "*",
                    "passable": false,
                    "description": "a natural stone wall",
                    "classes": ["wall", "natural"]
                },
                "location": {
                    "x": 19,
                    "y": 19
                },
                "isVisible": false,
                "isFogged": true
            }]
        ],
        "width": 20,
        "hallwaysGenerated": 4,
        "DIRECTION_NORTH": "North",
        "DIRECTION_EAST": "East",
        "DIRECTION_SOUTH": "South",
        "DIRECTION_WEST": "West"
    };

});
