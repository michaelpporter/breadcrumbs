#![cfg(target_arch = "wasm32")]

extern crate wasm_bindgen_test;

use breadcrumbs_graph_wasm::{
    data::{
        construction::{GCEdgeData, GCNodeData},
        rules::TransitiveGraphRule,
    },
    graph::NoteGraph,
    update::{
        AddEdgeGraphUpdate, AddNoteGraphUpdate, RemoveNoteGraphUpdate, RenameNoteGraphUpdate,
        batch::BatchGraphUpdate,
    },
    utils::graph_eq,
};
use wasm_bindgen_test::*;

mod common;

#[wasm_bindgen_test]
fn test_empty_update_does_nothing() {
    let data = common::tdata_generate_tree(2, 2);
    let mut graph_1 = common::tdata_to_graph(data.clone());
    let graph_2 = common::tdata_to_graph(data);

    let batch = BatchGraphUpdate::new();
    graph_1.apply_update(batch).unwrap();

    assert!(graph_eq(&graph_1.graph, &graph_2.graph));
    graph_1.assert_correct_trackers();
}

#[wasm_bindgen_test]
fn test_remove_update() {
    let data = common::tdata_generate_tree(2, 2);
    let mut graph = common::tdata_to_graph(data);

    let mut batch = BatchGraphUpdate::new();
    RemoveNoteGraphUpdate::new("0".to_string()).add_to_batch(&mut batch);
    graph.apply_update(batch).unwrap();

    let node_0 = graph.int_get_node_index(&"0".to_string()).unwrap();
    let node_0_weight = graph.int_get_node_weight(node_0).unwrap();

    assert_eq!(node_0_weight.resolved, false);
    assert_eq!(graph.int_has_outgoing_edges(node_0), false);
    assert!(graph.int_has_edge_by_name(&"root".to_string(), &"0".to_string(), &"down".to_string()));

    graph.assert_correct_trackers();
}

#[wasm_bindgen_test]
fn test_remove_add_as_one_update() {
    let data = common::tdata_generate_tree(2, 2);
    let mut graph_1 = common::tdata_to_graph(data.clone());
    let graph_2 = common::tdata_to_graph(data);

    let mut batch = BatchGraphUpdate::new();
    RemoveNoteGraphUpdate::new("0".to_string()).add_to_batch(&mut batch);
    AddNoteGraphUpdate::new(GCNodeData::new("0".to_string(), vec![], true, false, false))
        .add_to_batch(&mut batch);
    AddEdgeGraphUpdate::new(GCEdgeData::new(
        "0".to_string(),
        "00".to_string(),
        "down".to_string(),
        "typed-link".to_string(),
    ))
    .add_to_batch(&mut batch);
    AddEdgeGraphUpdate::new(GCEdgeData::new(
        "0".to_string(),
        "01".to_string(),
        "down".to_string(),
        "typed-link".to_string(),
    ))
    .add_to_batch(&mut batch);

    graph_1.apply_update(batch).unwrap();

    assert!(graph_eq(&graph_1.graph, &graph_2.graph));

    graph_1.assert_correct_trackers();
}

#[wasm_bindgen_test]
fn test_remove_add_as_separate_updates() {
    let data = common::tdata_generate_tree(2, 2);
    let mut graph_1 = common::tdata_to_graph(data.clone());
    let graph_2 = common::tdata_to_graph(data);

    let mut batch_1 = BatchGraphUpdate::new();
    RemoveNoteGraphUpdate::new("0".to_string()).add_to_batch(&mut batch_1);

    graph_1.apply_update(batch_1).unwrap();

    let mut batch_2 = BatchGraphUpdate::new();
    AddNoteGraphUpdate::new(GCNodeData::new("0".to_string(), vec![], true, false, false))
        .add_to_batch(&mut batch_2);
    AddEdgeGraphUpdate::new(GCEdgeData::new(
        "0".to_string(),
        "00".to_string(),
        "down".to_string(),
        "typed-link".to_string(),
    ))
    .add_to_batch(&mut batch_2);
    AddEdgeGraphUpdate::new(GCEdgeData::new(
        "0".to_string(),
        "01".to_string(),
        "down".to_string(),
        "typed-link".to_string(),
    ))
    .add_to_batch(&mut batch_2);
    graph_1.apply_update(batch_2).unwrap();

    assert!(graph_eq(&graph_1.graph, &graph_2.graph));

    graph_1.assert_correct_trackers();
}

#[wasm_bindgen_test]
fn test_add_edge_to_unresolved() {
    let data = common::tdata_generate_tree(2, 2);
    let mut graph = common::tdata_to_graph(data.clone());

    let mut batch = BatchGraphUpdate::new();
    AddEdgeGraphUpdate::new(GCEdgeData::new(
        "00".to_string(),
        "000".to_string(),
        "down".to_string(),
        "typed-link".to_string(),
    ))
    .add_to_batch(&mut batch);

    graph.apply_update(batch).unwrap();

    let node_000 = graph.int_get_node_index(&"000".to_string()).unwrap();

    assert_eq!(graph.int_has_incoming_edges(node_000), true);
    assert_eq!(graph.int_has_outgoing_edges(node_000), false);
    assert_eq!(graph.get_node("000".to_string()).unwrap().resolved, false);
}

#[wasm_bindgen_test]
fn test_unresolved_node_can_have_outgoing_edges() {
    let nodes = vec![
        GCNodeData::new("a".to_string(), vec![], true, false, false),
        GCNodeData::new("b".to_string(), vec![], true, false, false),
    ];
    let edges = vec![
        GCEdgeData::new(
            "a".to_string(),
            "c".to_string(),
            "1".to_string(),
            "typed-link".to_string(),
        ),
        GCEdgeData::new(
            "a".to_string(),
            "b".to_string(),
            "2".to_string(),
            "typed-link".to_string(),
        ),
        GCEdgeData::new(
            "b".to_string(),
            "d".to_string(),
            "3".to_string(),
            "typed-link".to_string(),
        ),
    ];

    // This is how the graph looks like. The uppercase letters are the resolved
    // nodes.
    //
    // A ---2--> B
    // |         |
    // |         |
    // 1         3
    // |         |
    // v         v
    // c         d

    let rules = vec![
        TransitiveGraphRule::new(
            "r1".to_string(),
            vec!["1".to_string()],
            "inv1".to_string(),
            5,
            false,
            true,
        ),
        TransitiveGraphRule::new(
            "r2".to_string(),
            vec!["inv1".to_string(), "2".to_string(), "3".to_string()],
            "4".to_string(),
            5,
            false,
            false,
        ),
        TransitiveGraphRule::new(
            "r3".to_string(),
            vec!["4".to_string()],
            "inv4".to_string(),
            5,
            false,
            true,
        ),
    ];

    // Rule1 inverts edge 1 between a and c
    // Rule2 creates an new edge 4 between c and d
    // Rule3 inverts edge 4 between c and d
    //
    // A ---2--> B
    // ^         |
    // |         |
    // 1         3
    // |         |
    // v         v
    // c <--4--> d

    let mut graph = NoteGraph::new();
    graph.build_graph(nodes, edges, rules).unwrap();

    let node_c = graph.int_get_node_index(&"c".to_string()).unwrap();
    assert_eq!(graph.int_has_incoming_edges(node_c), true);
    assert_eq!(graph.int_has_outgoing_edges(node_c), true);

    let node_d = graph.int_get_node_index(&"d".to_string()).unwrap();
    assert_eq!(graph.int_has_incoming_edges(node_d), true);
    assert_eq!(graph.int_has_outgoing_edges(node_d), true);

    assert_eq!(graph.graph.node_count(), 4);

    let _ = graph
        .int_get_edge_by_name(&"c".to_string(), &"d".to_string(), &"4".to_string())
        .unwrap();
    let _ = graph
        .int_get_edge_by_name(&"d".to_string(), &"c".to_string(), &"inv4".to_string())
        .unwrap();

    let mut batch = BatchGraphUpdate::new();
    RemoveNoteGraphUpdate::new("b".to_string()).add_to_batch(&mut batch);
    graph.apply_update(batch).unwrap();

    // The graph should now look like this:
    //
    // A ---2--> b
    // ^
    // |
    // 1
    // |
    // v
    // c

    assert_eq!(graph.get_node("b".to_string()).unwrap().resolved, false);

    let node_c = graph.int_get_node_index(&"c".to_string()).unwrap();
    assert_eq!(graph.int_has_incoming_edges(node_c), true);
    assert_eq!(graph.int_has_outgoing_edges(node_c), true);

    assert_eq!(graph.int_get_node_index(&"d".to_string()), None);

    assert_eq!(graph.graph.node_count(), 3);

    let mut batch = BatchGraphUpdate::new();
    RemoveNoteGraphUpdate::new("a".to_string()).add_to_batch(&mut batch);
    graph.apply_update(batch).unwrap();

    // The graph should now be empty, otherwise we leaked unresolved nodes.

    assert_eq!(graph.graph.node_count(), 0);
    assert_eq!(graph.graph.edge_count(), 0);
}

// Regression: apply_update removed every implied edge before applying the
// batch, so a failing update returned early and left the graph without any
// implied edges until the next full rebuild.
#[wasm_bindgen_test]
fn test_failed_update_keeps_graph_consistent() {
    let rules = || {
        vec![TransitiveGraphRule::new(
            "".to_string(),
            vec!["down".to_string()],
            "up".to_string(),
            5,
            false,
            true,
        )]
    };
    let data = common::tdata_generate_tree(2, 2);

    let mut graph_1 = NoteGraph::new();
    graph_1.build_graph(data.0.clone(), data.1.clone(), rules()).unwrap();
    let mut graph_2 = NoteGraph::new();
    graph_2.build_graph(data.0, data.1, rules()).unwrap();
    // Rebuilding implied edges reorders them, so compare against a graph that
    // went through an empty update rather than a freshly built one.
    graph_2.apply_update(BatchGraphUpdate::new()).unwrap();

    let mut batch = BatchGraphUpdate::new();
    RemoveNoteGraphUpdate::new("does-not-exist".to_string()).add_to_batch(&mut batch);
    assert!(graph_1.apply_update(batch).is_err());

    assert!(graph_1.int_has_edge_by_name(&"0".to_string(), &"root".to_string(), &"up".to_string()));
    assert!(graph_eq(&graph_1.graph, &graph_2.graph));
    graph_1.assert_correct_trackers();
}

fn rename(graph: &mut NoteGraph, from: &str, to: &str) -> bool {
    let mut batch = BatchGraphUpdate::new();
    RenameNoteGraphUpdate::new(from.to_string(), to.to_string()).add_to_batch(&mut batch);
    graph.apply_update(batch).is_ok()
}

fn node(path: &str) -> GCNodeData {
    GCNodeData::new(path.to_string(), vec![], true, false, false)
}

fn edge(from: &str, to: &str, edge_type: &str) -> GCEdgeData {
    GCEdgeData::new(
        from.to_string(),
        to.to_string(),
        edge_type.to_string(),
        "typed-link".to_string(),
    )
}

// Regression: renaming a note to a path that other notes already link to left
// the unresolved placeholder in the graph, holding those links, but no longer
// reachable by name.
#[wasm_bindgen_test]
fn test_rename_onto_unresolved_node_takes_over_its_edges() {
    let mut graph = NoteGraph::new();
    graph
        .build_graph(
            vec![node("a"), node("src"), node("child")],
            vec![
                edge("a", "child", "down"),
                edge("src", "b", "down"),
                // Unresolved nodes can have outgoing edges too.
                edge("b", "src", "up"),
            ],
            vec![],
        )
        .unwrap();

    assert!(rename(&mut graph, "a", "b"));

    assert_eq!(graph.graph.node_count(), 3);
    assert!(graph.get_node("b".to_string()).unwrap().resolved);
    assert!(graph.int_has_edge_by_name("b", "child", "down"));
    assert!(graph.int_has_edge_by_name("src", "b", "down"));
    assert!(graph.int_has_edge_by_name("b", "src", "up"));
    graph.assert_correct_trackers();
}

#[wasm_bindgen_test]
fn test_rename_onto_unresolved_node_does_not_duplicate_edges() {
    let mut graph = NoteGraph::new();
    graph
        .build_graph(
            vec![node("a"), node("src")],
            vec![edge("src", "a", "down"), edge("src", "b", "down")],
            vec![],
        )
        .unwrap();

    assert!(rename(&mut graph, "a", "b"));

    assert_eq!(graph.graph.node_count(), 2);
    assert_eq!(graph.graph.edge_count(), 1);
    graph.assert_correct_trackers();
}

#[wasm_bindgen_test]
fn test_rename_onto_resolved_node_fails() {
    let mut graph = NoteGraph::new();
    graph
        .build_graph(vec![node("a"), node("b")], vec![], vec![])
        .unwrap();

    assert!(!rename(&mut graph, "a", "b"));

    assert!(graph.has_node("a".to_string()));
    assert!(graph.has_node("b".to_string()));
    graph.assert_correct_trackers();
}

#[wasm_bindgen_test]
fn test_rename_to_same_name_does_nothing() {
    let mut graph = NoteGraph::new();
    graph
        .build_graph(vec![node("a"), node("b")], vec![edge("a", "b", "down")], vec![])
        .unwrap();

    assert!(rename(&mut graph, "a", "a"));

    assert!(graph.int_has_edge_by_name("a", "b", "down"));
    graph.assert_correct_trackers();
}
