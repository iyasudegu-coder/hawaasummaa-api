export async function getPosts(req, res) {
  const supabase = req.app.locals.supabase;
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
}

export async function createPost(req, res) {
  const supabase = req.app.locals.supabase;
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: 'title fi content dirqama' });
  }

  const { data, error } = await supabase
    .from('posts')
    .insert([{ title, content }])
    .select()
    .single();

  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
}

export async function getPostById(req, res) {
  const supabase = req.app.locals.supabase;
  const { id } = req.params;

  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('id', id)
    .single();

  if (error) return res.status(404).json({ error: error.message });
  res.json(data);
}

export async function updatePost(req, res) {
  const supabase = req.app.locals.supabase;
  const { id } = req.params;
  const { title, content } = req.body;

  const { data, error } = await supabase
    .from('posts')
    .update({ title, content })
    .eq('id', id)
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
}

export async function deletePost(req, res) {
  const supabase = req.app.locals.supabase;
  const { id } = req.params;

  const { error } = await supabase
    .from('posts')
    .delete()
    .eq('id', id);

  if (error) return res.status(400).json({ error: error.message });
  res.json({ deleted: true, id });
}