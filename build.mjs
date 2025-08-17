import esbuild from 'esbuild';
import http from 'http';

const isWatch = process.argv.includes('--watch');

const esbuildOptions = {
    entryPoints: ['index.tsx'],
    bundle: true,
    outfile: 'bundle.js',
    sourcemap: true,
    target: ['es2020'],
    define: {
        'process.env.SUPABASE_URL': JSON.stringify(process.env.SUPABASE_URL || ''),
        'process.env.SUPABASE_ANON_KEY': JSON.stringify(process.env.SUPABASE_ANON_KEY || ''),
        'process.env.API_KEY': JSON.stringify(process.env.API_KEY || ''),
    },
    loader: {
        '.tsx': 'tsx',
        '.ts': 'ts',
    },
    // Use tsconfig.json for path aliases like @/*
    tsconfig: 'tsconfig.json',
};

const serve = () => {
    esbuild.serve({
        servedir: '.',
        port: 8000,
    }, esbuildOptions).then(server => {
        console.log('Server is live at http://localhost:' + server.port);
    }).catch((e) => {
        console.error("Could not start server", e);
        process.exit(1);
    });
};

const build = async () => {
    try {
        const result = await esbuild.build(esbuildOptions);
        if (result.errors.length > 0) {
            console.error('Build failed:', result.errors);
            process.exit(1);
        }
        console.log('Build successful.');
    } catch (e) {
        console.error('Build failed:', e);
        process.exit(1);
    }
};

if (isWatch) {
    serve();
} else {
    build();
}
